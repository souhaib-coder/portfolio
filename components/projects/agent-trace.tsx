"use client";

import { useEffect, useId, useMemo, useState, type KeyboardEvent } from "react";
import { localize } from "@/i18n/config";
import { useI18n } from "@/i18n/locale-provider";
import { cn, pad } from "@/lib/utils";
import type { AgentTraceData, ArchitectureLayer } from "@/types";

/** Delay between two steps while the walkthrough plays. */
const STEP_MS = 2000;
/** The agent that pauses the graph to ask the user a question (human in the loop). */
const HUMAN_IN_THE_LOOP = "clarifier";

type StepState = "active" | "waiting" | "done" | "queued";

const control =
  "inline-flex h-9 items-center justify-center border border-plate-line px-3 text-xs text-plate-mute transition-colors hover:border-plate-ink hover:text-plate-ink motion-reduce:transition-none";

/**
 * The instrument plate of a case study: a scripted walkthrough of a supervised
 * LangGraph agent graph (scenarios, play/pause, prev/next) linked to the
 * architecture X-Ray. The current step lights the components it uses; selecting
 * a component jumps to the first step that uses it. Not connected to the system.
 */
export function AgentTrace({ trace: data, layers: allLayers = [] }: { trace: AgentTraceData; layers?: ArchitectureLayer[] }) {
  const { locale, dict } = useI18n();
  const t = dict.trace;
  const trace = useMemo(() => localize(data, locale), [data, locale]);
  const baseId = useId();
  // The plate keeps it simple: only each layer's main component (its first node).
  const layers = allLayers.map((layer) => ({ ...layer, nodes: layer.nodes.slice(0, 1) }));

  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  /** Component picked in the X-Ray that the current scenario never uses. */
  const [picked, setPicked] = useState<{ label: string; detail: string } | null>(null);

  const scenario = trace.scenarios[scenarioIndex];
  const steps = scenario.steps;
  const last = steps.length - 1;
  const current = steps[step].agent;
  const uses = trace.uses ?? {};
  const roles = new Map([trace.supervisor, ...trace.agents].map((agent) => [agent.id, agent.role]));
  const lit = new Set(uses[current] ?? []);
  const human = current === HUMAN_IN_THE_LOOP;

  // Advance one step per tick while playing; stop on the last step. Playback only starts on request.
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      const nextStep = Math.min(step + 1, last);
      setStep(nextStep);
      if (nextStep >= last) setPlaying(false);
    }, STEP_MS);
    return () => window.clearTimeout(timer);
  }, [playing, step, last]);

  function goTo(index: number) {
    setPicked(null);
    setStep(Math.max(0, Math.min(last, index)));
  }

  function move(delta: number) {
    setPlaying(false);
    goTo(step + delta);
  }

  function play() {
    setPicked(null);
    if (step >= last) setStep(0);
    setPlaying(true);
  }

  function selectScenario(index: number) {
    setPlaying(false);
    setPicked(null);
    setScenarioIndex(index);
    setStep(0);
  }

  function pickComponent(label: string, detail: string) {
    setPlaying(false);
    const index = steps.findIndex((entry) => (uses[entry.agent] ?? []).includes(label));
    if (index >= 0) goTo(index);
    else setPicked({ label, detail });
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = trace.scenarios.length;
    const targets: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: count - 1 };
    if (!(event.key in targets)) return;
    event.preventDefault();
    const target = (targets[event.key] + count) % count;
    selectScenario(target);
    document.getElementById(`${baseId}-tab-${target}`)?.focus();
  }

  function stateOf(index: number): StepState {
    if (index < step) return "done";
    if (index > step) return "queued";
    return human ? "waiting" : "active";
  }

  const atEnd = step >= last;
  /** Half a column, in %: the progress line runs between the centres of the first and last stops. */
  const half = 50 / steps.length;

  return (
    <figure className="m-0 border border-plate-line bg-plate text-plate-ink">
      {/* Title bar + scenarios */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-plate-line px-4 py-3 text-xs text-plate-mute sm:px-5">
        <span className="font-mono font-medium text-plate-ink">{t.figure}</span>
        <span>{t.scripted}</span>
        <div role="tablist" aria-label={t.scenarios} className="flex flex-wrap gap-1.5 sm:ml-auto">
          {trace.scenarios.map((entry, index) => {
            const selected = index === scenarioIndex;
            return (
              <button
                key={entry.label}
                id={`${baseId}-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectScenario(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={cn(control, "h-8", selected && "border-plate-ink text-plate-ink")}
              >
                {entry.label}
              </button>
            );
          })}
        </div>
      </div>

      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${scenarioIndex}`} className="grid gap-7 p-4 sm:p-6">
        {/* 1. What the user asked */}
        <div className="max-w-xl border-l-2 border-plate-line pl-4">
          <p className="font-mono text-xs text-plate-mute">
            {t.sampleRequest} · {scenario.domain}
          </p>
          <p className="mt-1 font-serif text-xl leading-snug">“{scenario.query}”</p>
        </div>

        {/* 2. The path through the graph: one numbered stop per agent step, joined by a progress line */}
        <ol className="relative grid gap-2" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
          <span aria-hidden className="absolute top-[1.125rem] h-px bg-plate-line" style={{ left: `${half}%`, right: `${half}%` }} />
          <span
            aria-hidden
            className={cn(
              "absolute top-[1.125rem] h-px transition-[width] duration-300 motion-reduce:transition-none",
              human ? "bg-plate-human" : "bg-plate-signal",
            )}
            style={{ left: `${half}%`, width: `${(100 - 2 * half) * (last > 0 ? step / last : 1)}%` }}
          />
          {steps.map((entry, index) => {
            const state = stateOf(index);
            const now = state === "active" || state === "waiting";
            return (
              <li key={`${entry.agent}-${index}`} className="relative flex min-w-0 flex-col items-center text-center">
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    goTo(index);
                  }}
                  aria-current={now ? "step" : undefined}
                  aria-label={`${pad(index + 1)} ${entry.agent}: ${t.states[state]}`}
                  className={cn(
                    "relative z-10 grid size-9 place-items-center rounded-full border font-mono text-xs transition-colors duration-200 motion-reduce:transition-none",
                    state === "done" && "border-plate-ink bg-plate-ink text-plate",
                    state === "active" && "border-plate-signal bg-plate-signal text-plate",
                    state === "waiting" && "border-plate-human bg-plate-human text-plate",
                    state === "queued" && "border-plate-line bg-plate text-plate-mute hover:border-plate-mute",
                  )}
                >
                  {state === "done" ? "✓" : pad(index + 1)}
                </button>
                <span
                  className={cn(
                    "mt-2 max-w-full truncate font-mono text-xs sm:text-[0.8125rem]",
                    now ? "text-plate-ink" : "text-plate-mute",
                  )}
                >
                  {entry.agent}
                </span>
              </li>
            );
          })}
        </ol>

        {/* 3. What happens at this step */}
        <div
          aria-live="polite"
          className="grid gap-4 border border-plate-line bg-plate-2 p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:p-5"
        >
          <div className="min-w-0">
            {picked ? (
              <>
                <p className="font-mono text-xs text-plate-mute">{t.xray}</p>
                <p className="mt-1 text-lg font-semibold">{picked.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-plate-mute">{picked.detail}</p>
              </>
            ) : (
              <>
                <p className={cn("font-mono text-xs", human ? "text-plate-human" : "text-plate-signal")}>
                  {t.step(step + 1, steps.length)} · {t.states[stateOf(step)]}
                </p>
                <p className="mt-1 text-lg font-semibold">
                  <span className="font-mono">{current}</span>
                  <span className="font-normal text-plate-mute"> · {roles.get(current)}</span>
                </p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-plate-mute">{steps[step].text}</p>
              </>
            )}
          </div>
          <div className="flex gap-1.5">
            <button type="button" aria-label={t.prev} onClick={() => move(-1)} className={control}>
              ◀
            </button>
            <button
              type="button"
              aria-label={playing ? t.pauseLabel : t.playLabel}
              onClick={() => (playing ? setPlaying(false) : play())}
              className={cn(control, "min-w-24 border-plate-ink font-mono text-plate-ink")}
            >
              <span aria-hidden>{playing ? `❚❚ ${t.pause}` : atEnd ? `↻ ${t.replay}` : `▶ ${t.play}`}</span>
            </button>
            <button type="button" aria-label={t.next} onClick={() => move(1)} className={control}>
              ▶
            </button>
          </div>
        </div>

        {/* 4. Architecture X-Ray: four equal tiles; the layers this step runs on light up */}
        {layers.length > 0 && (
          <div>
            <p className="font-mono text-xs text-plate-mute">{t.xray}</p>
            <p className="mt-1 mb-3 text-xs text-plate-mute">{t.xrayHint}</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {layers.map((layer) =>
                layer.nodes.map((node) => {
                  const on = lit.has(node.label);
                  return (
                    <button
                      key={node.label}
                      type="button"
                      aria-pressed={on}
                      onClick={() => pickComponent(node.label, node.detail)}
                      className={cn(
                        "flex h-full flex-col items-start border bg-plate-2 px-3 py-3 text-left transition-[border-color,box-shadow] duration-150 motion-reduce:transition-none",
                        on
                          ? human
                            ? "border-plate-human shadow-[inset_0_3px_0_var(--color-plate-human)]"
                            : "border-plate-signal shadow-[inset_0_3px_0_var(--color-plate-signal)]"
                          : "border-plate-line hover:border-plate-mute",
                        picked?.label === node.label && "outline outline-1 outline-offset-2 outline-plate-ink outline-dashed",
                      )}
                    >
                      <span className="font-mono text-xs text-plate-mute">{layer.title}</span>
                      <span className="mt-1 text-sm font-medium">{node.label}</span>
                    </button>
                  );
                }),
              )}
            </div>
          </div>
        )}
      </div>
    </figure>
  );
}
