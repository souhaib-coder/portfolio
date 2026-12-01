import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { sectionIndex, type SectionId } from "@/lib/sections";
import { cn, pad } from "@/lib/utils";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  /** Accessible name when the section has no visible <h2>. */
  label?: string;
}

export function Section({ id, children, className, label }: SectionProps) {
  return (
    <section
      id={id}
      aria-label={label}
      aria-labelledby={label ? undefined : `${id}-title`}
      className={cn("relative py-14 sm:py-20", className)}
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

interface SectionHeaderProps {
  /** Section id, used to link the heading to its <section> and to look up its number. */
  id: SectionId;
  /** Mono tag, e.g. "Subject profile". */
  tag: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  action?: ReactNode;
}

/** Numbered section head: a ruled line with the section number, then the title. Numbers match the Lineage Spine. */
export function SectionHeader({ id, tag, title, description, className, action }: SectionHeaderProps) {
  return (
    <Reveal className={cn("mb-10 sm:mb-12", className)}>
      {/* The plain section name ("Skills") is the scannable label; the h2 below carries the voice. */}
      <p className="flex items-baseline gap-3 border-t border-fg pt-3 font-mono text-sm font-medium tracking-[0.14em] text-fg uppercase">
        <span className="text-accent">{pad(sectionIndex[id])}</span>
        {tag}
      </p>
      <div className="mt-5 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <h2 id={`${id}-title`} className="text-5xl font-bold text-fg sm:text-6xl lg:text-7xl">
            {title}
          </h2>
          {description && <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-muted sm:text-xl">{description}</p>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </Reveal>
  );
}
