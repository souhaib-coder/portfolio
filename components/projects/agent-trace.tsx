"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { localize } from "@/i18n/config";
import { useI18n } from "@/i18n/locale-provider";
import { cn } from "@/lib/utils";
import type { AgentTraceData } from "@/types";

/** Delay between two steps while the walkthrough plays. */
const STEP_MS = 1900;
/** The agent that pauses the graph to ask the user a question (human in the loop). */
const HUMAN_IN_THE_LOOP = "clarifier";

type NodeState = "active" | "waiting" | "done" | "queued" | "skipped";

const nodeStyles: Record<NodeState, { card: string; marker: string; label: string }> = {
  active: { card: "border-accent/50 bg-accent/7", marker: "bg-accent", label: "text-accent" },
  waiting: { card: "border-violet/60 bg-violet/8", marker: "bg-violet", label: "text-violet" },
  done: { card: "border-accent/22 bg-raised/85", marker: "bg-accent-deep", label: "text-success" },
  queued: { card: "border-line bg-raised/85", marker: "bg-line-strong", label: "text-subtle" },
  skipped: { card: "border-line bg-raised/85 opacity-40", marker: "bg-line-strong", label: "text-subtle" },
};

const roundButton =
  "inline-flex h-9 items-center justify-center rounded-full border border-line-strong bg-raised/60 text-fg transition-colors duration-200 hover:border-accent/50 motion-reduce:transition-none";

/**
 * Step-by-step walkthrough of a supervised LangGraph agent graph, with
 * scenarios, play/pause and prev/next. Scripted: not connected to the system.
 */
export function AgentTrace({ trace: data }: { trace: AgentTraceData }) {
  const { locale, dict } = useI18n();
  const t = dict.trace;
  const trace = useMemo(() => localize(data, locale), [data, locale]);
  const reduceMotion = useReducedMotion();
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const scenario = trace.scenarios[scenarioIndex];
  const steps = scenario.steps;
  const last = steps.length - 1;
  const current = steps[step].agent;

  // Advance one step per tick; stop on the last step.
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      const nextStep = Math.min(step + 1, last);
      setStep(nextStep);
      if (nextStep >= last) setPlaying(false);
    }, STEP_MS);
    return () => window.clearTimeout(timer);
  }, [playing, step, last]);

  // Autoplay once when the trace scrolls into view; pause when it leaves.
  const autoplayed = useRef(false);
  useEffect(() => {
    const element = rootRef.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !autoplayed.current && !reduceMotion) {
          autoplayed.current = true;
          setPlaying(true);
        }
        if (!entry.isIntersecting) setPlaying(false);
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [reduceMotion]);

  function play() {
    if (step >= last) setStep(0);
    setPlaying(true);
  }

  function move(delta: number) {
    setPlaying(false);
    setStep((value) => Math.max(0, Math.min(last, value + delta)));
  }

  function selectScenario(index: number) {
    autoplayed.current = true;
    setScenarioIndex(index);
    setStep(0);
    setPlaying(!reduceMotion);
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

  const visited = new Set(steps.slice(0, step).map((entry) => entry.agent));
  const inPath = new Set(steps.map((entry) => entry.agent));
  function stateOf(id: string): NodeState {
    if (id === current) return id === HUMAN_IN_THE_LOOP ? "waiting" : "active";
    if (visited.has(id)) return "done";
    return inPath.has(id) ? "queued" : "skipped";
  }

  const supervisorState = stateOf(trace.supervisor.id);
  const atEnd = step >= last;

  return (
    <div ref={rootRef} className="relative flex min-w-0 flex-col border-t border-line bg-ink/60 lg:border-t-0 lg:border-l">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-60" />

      {/* Meta */}
      <div className="relative flex flex-wrap items-center justify-between gap-2 px-7 pt-6 font-mono text-[0.6875rem] text-subtle">
        <span>
          {trace.slug} · {t.meta}
        </span>
        <span>{t.disclaimer}</span>
      </div>

      {/* Scenarios */}
      <div role="tablist" aria-label={t.scenarios} className="relative flex flex-wrap gap-1.5 px-7 pt-4">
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
              className={cn(
                "min-h-9 rounded-full border px-3.5 text-xs font-medium transition-colors duration-200 motion-reduce:transition-none",
                selected ? "border-accent/50 bg-accent/10 text-accent" : "border-line-strong text-muted hover:text-fg",
              )}
            >
              {entry.label}
            </button>
          );
        })}
      </div>

      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${scenarioIndex}`} className="relative">
        {/* Request */}
        <div className="mx-7 mt-3.5 flex flex-col gap-1 rounded-xl border border-line-strong bg-raised px-3.5 py-3">
          <span className="font-mono text-[10px] tracking-[0.16em] text-subtle uppercase">
            {t.sampleRequest} · {scenario.domain}
          </span>
          <span className="text-[15px] leading-[1.4] text-fg">“{scenario.query}”</span>
        </div>

        {/* Graph */}
        <div className="flex flex-col items-stretch px-7 pt-5">
          <div
            className={cn(
              "flex w-[min(260px,100%)] items-center gap-2.5 self-center rounded-xl border px-3 py-2.5 transition-all duration-300 motion-reduce:transition-none",
              nodeStyles[supervisorState].card,
            )}
          >
            <span aria-hidden className={cn("size-[9px] shrink-0 rounded-[2px]", nodeStyles[supervisorState].marker)} />
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="font-mono text-[13px] text-fg">{trace.supervisor.id}</span>
              <span className="text-[11.5px] leading-[1.35] text-muted">{trace.supervisor.role}</span>
            </span>
          </div>
          <span aria-hidden className="h-3.5 w-px self-center bg-line-strong" />
          <span aria-hidden className="mx-[10%] h-px bg-line-strong" />

          <ul className="grid grid-cols-[repeat(auto-fit,minmax(96px,1fr))] gap-2">
            {trace.agents.map((agent) => {
              const state = stateOf(agent.id);
              const styles = nodeStyles[state];
              return (
                <li key={agent.id} className="flex flex-col items-center">
                  <span
                    aria-hidden
                    className={cn(
                      "h-3.5 w-px transition-colors duration-300 motion-reduce:transition-none",
                      state === "active" || state === "waiting" ? "bg-accent" : "bg-line-strong",
                    )}
                  />
                  <div
                    className={cn(
                      "flex min-h-[108px] w-full flex-col gap-1.5 rounded-xl border p-2.5 transition-all duration-300 motion-reduce:transition-none",
                      styles.card,
                    )}
                  >
                    <span className="flex items-center gap-[7px]">
                      <span aria-hidden className={cn("size-2 shrink-0 rounded-[2px]", styles.marker)} />
                      <span className="font-mono text-xs text-fg">{agent.id}</span>
                    </span>
                    <span className="text-[11.5px] leading-[1.35] text-muted">{agent.role}</span>
                    <span className={cn("mt-auto font-mono text-[10px] tracking-[0.1em] uppercase", styles.label)}>{t.states[state]}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Narration */}
        <div aria-live="polite" className="mx-7 mt-5 flex min-h-[84px] flex-col gap-1.5 border-t border-line pt-4">
          <span className="font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
            {t.step(step + 1, steps.length)} · {current}
          </span>
          <span className="text-sm leading-[1.55] text-pretty text-fg">{steps[step].text}</span>
        </div>
      </div>

      {/* Path + controls */}
      <div className="relative mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line px-7 py-3.5 lg:mt-auto">
        <ol aria-label={t.executionPath} className="flex flex-wrap items-center gap-1.5 font-mono text-[0.6875rem]">
          {steps.map((entry, index) => (
            <li key={`${entry.agent}-${index}`} className="flex items-center gap-1.5">
              {index > 0 && (
                <span aria-hidden className="text-accent/60">
                  →
                </span>
              )}
              <span
                aria-current={index === step ? "step" : undefined}
                className={cn(
                  "rounded border bg-raised px-[7px] py-1 transition-colors duration-300 motion-reduce:transition-none",
                  index === step ? "border-accent/50" : "border-line-strong",
                  index <= step ? "text-fg" : "text-subtle",
                )}
              >
                {entry.agent}
              </span>
            </li>
          ))}
        </ol>
        <div className="flex gap-1.5">
          <button type="button" aria-label={t.prev} onClick={() => move(-1)} className={cn(roundButton, "w-9 text-sm")}>
            ‹
          </button>
          <button
            type="button"
            aria-label={playing ? t.pauseLabel : t.playLabel}
            onClick={() => (playing ? setPlaying(false) : play())}
            className={cn(roundButton, "px-3.5 font-mono text-[0.6875rem]")}
          >
            <span aria-hidden>{playing ? `❚❚ ${t.pause}` : atEnd ? `↻ ${t.replay}` : `▶ ${t.play}`}</span>
          </button>
          <button type="button" aria-label={t.next} onClick={() => move(1)} className={cn(roundButton, "w-9 text-sm")}>
            ›
          </button>
        </div>
      </div>
    </div>
  );
}
