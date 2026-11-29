"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { ProjectCard, type ProjectView } from "@/components/projects/project-card";
import { FilterBar } from "@/components/ui/filter-bar";
import { useI18n } from "@/i18n/locale-provider";
import { cn } from "@/lib/utils";
import type { Project, ProjectCategory } from "@/types";

type Filter = "All" | ProjectCategory;

export function ProjectGrid({ projects, filters }: { projects: Project[]; filters: Filter[] }) {
  const { dict } = useI18n();
  const t = dict.projects;
  const [filter, setFilter] = useState<Filter>("All");
  // X-ray: per-card overrides on top of the global default.
  const [xrayAll, setXrayAll] = useState(false);
  const [views, setViews] = useState<Record<string, ProjectView>>({});
  const hasArchitecture = projects.some((project) => project.architecture?.length);

  const counts = useMemo(() => {
    const result: Partial<Record<Filter, number>> = { All: projects.length };
    for (const option of filters) {
      if (option !== "All") result[option] = projects.filter((project) => project.categories.includes(option)).length;
    }
    return result;
  }, [projects, filters]);

  const visible = filter === "All" ? projects : projects.filter((project) => project.categories.includes(filter));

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
            aria-checked={xrayAll}
            onClick={() => {
              setXrayAll((value) => !value);
              setViews({});
            }}
            className={cn(
              "inline-flex min-h-9 items-center gap-2.5 rounded-full border bg-raised/60 py-1.5 pr-3.5 pl-1.5 font-mono text-xs text-fg transition-colors duration-200 hover:border-accent/50 motion-reduce:transition-none",
              xrayAll ? "border-accent/50" : "border-line-strong",
            )}
          >
            <span
              aria-hidden
              className={cn(
                "relative h-5 w-8 shrink-0 rounded-full transition-colors duration-200 motion-reduce:transition-none",
                xrayAll ? "bg-accent" : "bg-line-strong",
              )}
            >
              <span
                className={cn(
                  "absolute top-[3px] size-3.5 rounded-full bg-fg [transition:left_0.25s_var(--ease-out-expo)] motion-reduce:transition-none",
                  xrayAll ? "left-[15px]" : "left-[3px]",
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
              className="h-full"
            >
              <ProjectCard
                project={project}
                index={index}
                view={views[project.slug] ?? (xrayAll ? "system" : "preview")}
                onViewChange={(view) => setViews((current) => ({ ...current, [project.slug]: view }))}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
