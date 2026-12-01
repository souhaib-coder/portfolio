"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useI18n } from "@/i18n/locale-provider";
import { SCREENSHOT_QUALITY, cn, pad } from "@/lib/utils";
import type { Project } from "@/types";

type Shot = NonNullable<Project["gallery"]>[number];

/** Screens without a tour title: the alt's lead ("Login page — …", "Chat: …") names the tab, the rest describes it. */
function splitAlt(alt: string) {
  const match = alt.match(/^(.{3,40}?)(?: — |: )(.+)$/);
  if (!match) return { label: alt, description: alt };
  return { label: match[1], description: match[2].charAt(0).toUpperCase() + match[2].slice(1) };
}

/**
 * Annotated walk through a project's screens: one screen at a time, numbered
 * callouts on the screenshot and the same numbers in the notes beside it.
 */
export function InterfaceTour({ images }: { images: Shot[] }) {
  const { dict } = useI18n();
  const t = dict.caseStudy.gallery;
  const baseId = useId();
  const [index, setIndex] = useState(0);
  /** Callout highlighted by hovering or focusing it, on the image or in the list. */
  const [note, setNote] = useState<number | null>(null);

  const shot = images[index];
  const notes = shot.notes ?? [];
  // Phone screens keep their width small; long full-page captures scroll inside the frame.
  const phone = shot.height > shot.width && shot.width < 1000;
  const tall = !phone && shot.height > shot.width * 0.8;

  const tablistRef = useRef<HTMLDivElement>(null);

  function show(next: number) {
    const target = (next + images.length) % images.length;
    setIndex(target);
    setNote(null);
    // Bring the active tab's name into view: scroll the tab strip only, never the page.
    const list = tablistRef.current;
    const tab = document.getElementById(`${baseId}-tab-${target}`);
    if (list && tab) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
    }
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const delta = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!delta) return;
    event.preventDefault();
    const next = (index + delta + images.length) % images.length;
    show(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  }

  return (
    <div className="border border-line bg-surface">
      {/* Screens */}
      {/* No visible scrollbar: the strip slides to the active tab, whose red underline marks it. */}
      <div
        ref={tablistRef}
        role="tablist"
        aria-label={t.screens}
        className="relative flex [scrollbar-width:none] overflow-x-auto border-b border-line [&::-webkit-scrollbar]:hidden"
      >
        {images.map((image, i) => {
          const selected = i === index;
          return (
            <button
              key={image.src}
              id={`${baseId}-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => show(i)}
              onKeyDown={handleTabKeyDown}
              className={cn(
                "flex shrink-0 items-baseline gap-2 border-b-2 px-4 py-3 text-sm whitespace-nowrap transition-colors",
                selected ? "border-accent text-fg" : "border-transparent text-muted hover:text-fg",
              )}
            >
              <span className="font-mono text-xs text-subtle">{pad(i + 1)}</span>
              {image.title ?? splitAlt(image.alt).label}
            </button>
          );
        })}
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${index}`}
        className="grid gap-6 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_17rem]"
      >
        {/* Screenshot with numbered callouts */}
        <figure className="m-0 min-w-0">
          <div className={cn("border border-line bg-raised", tall && "max-h-[34rem] overflow-y-auto")}>
            <div
              className="relative mx-auto"
              style={{
                aspectRatio: `${shot.width} / ${shot.height}`,
                maxWidth: phone ? `${(34 * shot.width) / shot.height}rem` : undefined,
              }}
            >
              <Image
                quality={SCREENSHOT_QUALITY}
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="size-full object-contain"
              />
              {notes.map((entry, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`${pad(i + 1)} · ${entry.text}`}
                  onMouseEnter={() => setNote(i)}
                  onMouseLeave={() => setNote(null)}
                  onFocus={() => setNote(i)}
                  onBlur={() => setNote(null)}
                  className={cn(
                    "absolute grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent font-mono text-xs text-ink ring-4 transition-[box-shadow] motion-reduce:transition-none",
                    note === i ? "ring-accent/35" : "ring-ink/70",
                  )}
                  style={{ left: `${entry.x}%`, top: `${entry.y}%` }}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
          {/* Without callouts the description sits beside the screen instead. */}
          {notes.length > 0 && <figcaption className="mt-3 text-sm text-subtle">{shot.alt}</figcaption>}
        </figure>

        {/* Notes, numbered like the callouts */}
        <div className="flex min-w-0 flex-col">
          {notes.length === 0 && (
            <p className="border-l-2 border-line py-1 pl-3 font-serif text-base leading-snug text-muted">
              {splitAlt(shot.alt).description}
            </p>
          )}
          <ol className="grid gap-3">
            {notes.map((entry, i) => (
              <li
                key={i}
                onMouseEnter={() => setNote(i)}
                onMouseLeave={() => setNote(null)}
                className={cn(
                  "grid grid-cols-[1.75rem_minmax(0,1fr)] gap-3 border-l-2 py-1 pl-3 font-serif text-base leading-snug transition-colors",
                  note === i ? "border-accent text-fg" : "border-line text-muted",
                )}
              >
                <span className="grid size-6 place-items-center rounded-full bg-accent font-mono text-xs text-ink">{i + 1}</span>
                {entry.text}
              </li>
            ))}
          </ol>

          <div className="mt-6 flex items-center gap-2 lg:mt-auto lg:pt-6">
            <button
              type="button"
              onClick={() => show(index - 1)}
              aria-label={t.previous}
              className="grid size-9 place-items-center border border-line-strong text-fg transition-colors hover:border-fg"
            >
              <ChevronLeft className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => show(index + 1)}
              aria-label={t.next}
              className="grid size-9 place-items-center border border-line-strong text-fg transition-colors hover:border-fg"
            >
              <ChevronRight className="size-4" aria-hidden />
            </button>
            <span className="ml-2 font-mono text-xs text-subtle">
              {pad(index + 1)} / {pad(images.length)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
