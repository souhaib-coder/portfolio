"use client";

import { useActiveSection } from "@/hooks/use-active-section";
import { useI18n } from "@/i18n/locale-provider";
import { cn, pad } from "@/lib/utils";

export function CaseStudyToc({ items }: { items: Array<{ id: string; title: string }> }) {
  const { dict } = useI18n();
  const active = useActiveSection(items.map((item) => item.id));

  return (
    <nav
      aria-label={dict.caseStudy.sectionsLabel}
      className="sticky top-[calc(var(--nav-height)+0.5rem)] z-20 -mx-4 overflow-x-auto border-y border-line bg-ink/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:sticky lg:top-[calc(var(--nav-height)+2rem)] lg:mx-0 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
    >
      <p className="mb-2 hidden label-mono text-subtle lg:block">{dict.caseStudy.contents}</p>
      <ol className="flex w-max gap-2 lg:w-auto lg:flex-col lg:gap-1 lg:border-l lg:border-line">
        {items.map((item, index) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "flex gap-2 rounded-full border px-3 py-2 text-xs whitespace-nowrap transition-colors lg:-ml-px lg:rounded-none lg:border-y-0 lg:border-r-0 lg:border-l lg:py-1.5 lg:pl-4 lg:text-sm",
                  isActive ? "border-accent/40 bg-accent/5 text-fg lg:border-accent lg:bg-transparent" : "border-line bg-surface text-muted hover:text-fg lg:border-transparent lg:bg-transparent",
                )}
              >
                <span className={cn("font-mono text-xs", isActive ? "text-accent" : "text-subtle")}>{pad(index + 1)}</span>
                {item.title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
