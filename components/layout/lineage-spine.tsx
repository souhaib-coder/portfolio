"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/locale-provider";
import { getSectionIndex, SPINE_TAKEOVER_PX } from "@/lib/sections";
import { cn, pad } from "@/lib/utils";

/** Below this viewport width the spine is hidden. */
const MIN_WIDTH = 1024;
/** Width of the centred content column (max-w-7xl). */
const CONTENT_WIDTH = 1280;
/** Labels need at least this much room in the left gutter. */
const LABEL_GUTTER = 150;
/** A section becomes current once its top crosses this fraction of the viewport. */
const PROBE = 0.35;

interface SpineState {
  /** Section top as a fraction of the document height, per navigation entry. */
  tops: number[];
  active: number;
  /** (scrollY + probe) / document height, clamped to 1. */
  progress: number;
  viewport: number;
  /** False near the top of the page, where the header navigation is shown instead. */
  shown: boolean;
}

/**
 * Fixed vertical section map in the left gutter: where you are on the page,
 * and a jump link to every section.
 */
export function LineageSpine() {
  const { dict, content } = useI18n();
  const items = content.navigation;
  const [state, setState] = useState<SpineState | null>(null);
  const key = items.map((item) => item.sectionId).join("|");

  useEffect(() => {
    const ids = key.split("|");
    let tops: number[] = [];
    let frame = 0;

    const measureScroll = () => {
      const docHeight = document.documentElement.scrollHeight;
      const y = window.scrollY;
      const height = window.innerHeight;
      const probe = y + height * PROBE;
      let active = 0;
      ids.forEach((id, index) => {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top + y <= probe) active = index;
      });
      if (y + height >= docHeight - 4) active = ids.length - 1;
      setState({ tops, active, progress: Math.min(1, probe / docHeight), viewport: window.innerWidth, shown: y > SPINE_TAKEOVER_PX });
    };

    const measure = () => {
      const docHeight = document.documentElement.scrollHeight;
      tops = ids.map((id) => {
        const element = document.getElementById(id);
        return element ? (element.getBoundingClientRect().top + window.scrollY) / docHeight : 0;
      });
      measureScroll();
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        measureScroll();
      });
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    // Filters (projects, certifications, tech stack) change the page height.
    const main = document.getElementById("main");
    const observer = main ? new ResizeObserver(measure) : null;
    if (main) observer?.observe(main);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      observer?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [key]);

  if (!state || state.viewport < MIN_WIDTH) return null;

  const gutter = (state.viewport - CONTENT_WIDTH) / 2;
  const showLabels = gutter >= LABEL_GUTTER;
  const indexOf = (position: number) => getSectionIndex(items[position].sectionId) ?? position;

  return (
    <nav
      aria-label={dict.spine.label}
      inert={!state.shown}
      className={cn(
        "fixed top-[120px] bottom-14 z-40 hidden w-0.5 transition-opacity duration-300 min-[1024px]:block motion-reduce:transition-none",
        state.shown ? "opacity-100" : "opacity-0",
      )}
      style={{ left: showLabels ? `${Math.max(24, gutter - 128)}px` : "14px" }}
    >
      <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-line" />
      <span
        aria-hidden
        className="absolute top-0 left-0 w-px bg-fg transition-[height] duration-150 ease-linear motion-reduce:transition-none"
        style={{ height: `${state.progress * 100}%` }}
      />

      <ol>
        {items.map((item, position) => {
          const current = position === state.active;
          const past = position < state.active;
          const label = `${pad(indexOf(position))} ${item.label}`;
          return (
            <li key={item.sectionId}>
              <a
                href={`#${item.sectionId}`}
                aria-current={current ? "location" : undefined}
                aria-label={`[${pad(indexOf(position))}] ${item.label}`}
                className="group absolute -left-[5px] flex min-w-6 -translate-y-1/2 items-center gap-2.5 rounded-sm py-3 pr-2"
                style={{ top: `${(state.tops[position] ?? 0) * 100}%` }}
              >
                <span
                  aria-hidden
                  className={cn(
                    "size-[11px] shrink-0 rounded-[2px] border transition-all duration-[250ms] motion-reduce:transition-none",
                    current ? "border-accent bg-accent" : past ? "border-fg bg-fg" : "border-line-strong bg-ink",
                  )}
                />
                {showLabels && (
                  <span
                    aria-hidden
                    className={cn(
                      "text-xs leading-none whitespace-nowrap transition-colors duration-200 group-hover:text-fg motion-reduce:transition-none",
                      current ? "font-semibold text-fg" : past ? "text-fg" : "text-subtle",
                    )}
                  >
                    {label}
                  </span>
                )}
              </a>
            </li>
          );
        })}
      </ol>

      <p aria-hidden className="absolute -bottom-[30px] -left-[5px] font-mono text-xs tracking-[0.12em] whitespace-nowrap text-subtle">
        {pad(indexOf(state.active))} / {pad(indexOf(items.length - 1))}
      </p>
    </nav>
  );
}
