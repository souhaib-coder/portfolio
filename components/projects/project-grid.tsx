"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/projects/project-card";
import { FilterBar } from "@/components/ui/filter-bar";
import { useI18n } from "@/i18n/locale-provider";
import { cn } from "@/lib/utils";
import type { Project, ProjectCategory } from "@/types";

type Filter = "All" | ProjectCategory;

/** Projects shown before "Show all": the flagship (2×2 cells) and five more fill three rows of three. */
const INITIAL_COUNT = 6;

export function ProjectGrid({ projects, filters }: { projects: Project[]; filters: Filter[] }) {
  const { dict } = useI18n();
  const t = dict.projects;
  const [filter, setFilter] = useState<Filter>("All");
  const [showAll, setShowAll] = useState(false);
  // X-ray is opt-in: one switch, off by default, swaps every cover for its architecture.
  const [xray, setXray] = useState(false);
  const hasArchitecture = projects.some((project) => project.architecture?.length);

  const counts = useMemo(() => {
    const result: Partial<Record<Filter, number>> = { All: projects.length };
    for (const option of filters) {
      if (option !== "All") result[option] = projects.filter((project) => project.categories.includes(option)).length;
    }
    return result;
  }, [projects, filters]);

  const filtered = filter === "All" ? projects : projects.filter((project) => project.categories.includes(filter));
  // A category filter already narrows the list; the "Show all" cut applies to the full list only.
  const visible = filter === "All" && !showAll ? filtered.slice(0, INITIAL_COUNT) : filtered;

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <FilterBar
          label={t.filterLabel}
          getLabel={(option) => t.categories[option]}
          options={filters}
          value={filter}
          onChange={setFilter}
          counts={counts}
        />
        {hasArchitecture && (
          <button
            type="button"
            role="switch"
            aria-checked={xray}
            onClick={() => setXray((value) => !value)}
            className="inline-flex min-h-11 items-center gap-2.5 py-1.5 font-mono text-xs text-muted transition-colors duration-200 hover:text-fg motion-reduce:transition-none sm:min-h-9"
          >
            <span
              aria-hidden
              className={cn(
                "relative h-5 w-8 shrink-0 rounded-full border transition-colors duration-200 motion-reduce:transition-none",
                xray ? "border-fg bg-fg" : "border-line-strong bg-transparent",
              )}
            >
              <span
                className={cn(
                  "absolute top-[2px] size-3.5 rounded-full [transition:left_0.25s_var(--ease-out-expo)] motion-reduce:transition-none",
                  xray ? "left-[14px] bg-ink" : "left-[2px] bg-line-strong",
                )}
              />
            </span>
            {t.xray}
          </button>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {t.shown(visible.length)}
      </p>
      <motion.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project, index) => (
            <motion.li
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className={cn("h-full", project.featured && "sm:col-span-2 lg:row-span-2")}
            >
              <ProjectCard project={project} index={index} system={xray} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {filter === "All" && filtered.length > INITIAL_COUNT && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll((value) => !value)}
            className="inline-flex min-h-11 items-center border border-fg px-5 text-sm font-medium text-fg transition-colors hover:bg-fg hover:text-ink"
          >
            {showAll ? t.showLess : t.showAll(filtered.length)}
          </button>
        </div>
      )}
    </div>
  );
}
