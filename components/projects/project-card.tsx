"use client";

import Image from "next/image";
import { useId } from "react";
import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import { SignalVisual } from "@/components/projects/signal-visual";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Tag } from "@/components/ui/tag";
import { useI18n } from "@/i18n/locale-provider";
import { cn, pad, toneClass } from "@/lib/utils";
import { getProjectRepositories } from "@/lib/content";
import type { Project } from "@/types";

const MAX_TAGS = 5;

export type ProjectView = "preview" | "system";

interface ProjectCardProps {
  project: Project;
  index: number;
  /** X-ray: "system" swaps the cover for the layered architecture. */
  view?: ProjectView;
  onViewChange?: (view: ProjectView) => void;
}

export function ProjectCard({ project, index, view = "preview", onViewChange }: ProjectCardProps) {
  const { locale, dict } = useI18n();
  const baseId = useId();
  const layers = project.architecture?.length ? project.architecture : null;
  const system = Boolean(layers) && view === "system";
  const t = dict.projects;
  const extraTags = project.technologies.length - MAX_TAGS;
  const repositories = getProjectRepositories(project, t.code);

  return (
    <SpotlightCard className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-lg hover:shadow-accent/5">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-ink/60">
        <div
          id={`${baseId}-preview`}
          role={layers ? "tabpanel" : undefined}
          aria-labelledby={layers ? `${baseId}-tab-preview` : undefined}
          aria-hidden={system || undefined}
          className={cn(
            "absolute inset-0 [transition:opacity_0.3s,transform_0.4s_var(--ease-out-expo)] motion-reduce:transition-none",
            system ? "scale-[0.97] opacity-0" : "scale-100 opacity-100",
          )}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className={cn(
                "object-contain transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none",
                toneClass(project.imageTone),
              )}
            />
          ) : (
            <>
              <div aria-hidden className="absolute inset-0 bg-grid opacity-60" />
              <SignalVisual seed={index + 3} className="absolute inset-x-0 bottom-0 h-3/4 w-full opacity-80" />
            </>
          )}
        </div>

        {layers && (
          <div
            id={`${baseId}-system`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-system`}
            aria-hidden={!system}
            className={cn(
              "absolute inset-0 z-10 grid content-center gap-1.5 overflow-auto bg-ink bg-grid [background-size:24px_24px] px-3 pt-10 pb-3 transition-[opacity,visibility] duration-300 motion-reduce:transition-none",
              system ? "visible opacity-100" : "invisible opacity-0",
            )}
            style={{ gridTemplateColumns: `repeat(${layers.length}, minmax(0, 1fr))` }}
          >
            {layers.map((layer, layerIndex) => (
              <div key={layerIndex} className="flex min-w-0 flex-col gap-1">
                <p className="truncate font-mono text-[0.5625rem] leading-[1.2] tracking-[0.1em] text-subtle uppercase">
                  <span className="text-accent">{pad(layerIndex + 1)}</span> {layer.title}
                </p>
                {layer.nodes.map((node, nodeIndex) => (
                  <p
                    key={nodeIndex}
                    title={node.detail}
                    className={cn(
                      "rounded-md border bg-raised/92 px-[5px] py-1 font-mono text-[0.625rem] leading-[1.25] [overflow-wrap:anywhere] text-fg",
                      nodeIndex === 0 ? "border-accent/45" : "border-line-strong",
                    )}
                  >
                    {node.label}
                  </p>
                ))}
              </div>
            ))}
          </div>
        )}

        {project.featured && (
          <span className="absolute top-3 left-3 z-10 rounded-full border border-accent/30 bg-ink/80 px-2.5 py-1 font-mono text-[0.625rem] tracking-wider text-accent uppercase backdrop-blur">
            {t.featuredBadge}
          </span>
        )}

        {layers && (
          <div
            role="tablist"
            aria-label={t.viewLabel(project.title)}
            className="absolute top-2.5 right-2.5 z-20 flex gap-0.5 rounded-full border border-line-strong bg-ink/85 p-[3px] backdrop-blur"
          >
            {(["preview", "system"] as const).map((option) => {
              const selected = view === option;
              return (
                <button
                  key={option}
                  id={`${baseId}-tab-${option}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${baseId}-${option}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => onViewChange?.(option)}
                  onKeyDown={(event) => {
                    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
                    event.preventDefault();
                    const next = option === "preview" ? "system" : "preview";
                    onViewChange?.(next);
                    document.getElementById(`${baseId}-tab-${next}`)?.focus();
                  }}
                  className={cn(
                    "rounded-full px-2.5 py-[5px] font-mono text-[0.625rem] tracking-[0.06em] transition-colors duration-200 motion-reduce:transition-none",
                    selected ? "bg-accent text-ink" : "text-muted hover:text-fg",
                  )}
                >
                  {option === "preview" ? t.preview : t.system}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between font-mono text-[0.6875rem] text-subtle">
          <span>{project.categories.map((category) => t.categories[category]).join(" · ")}</span>
          {project.year && <span>{project.year}</span>}
        </div>
        <h3 className="mt-3 text-xl font-medium tracking-tight text-fg">
          {project.hasCaseStudy ? (
            // Stretched link: the whole card opens the case study.
            <Link href={`/${locale}/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{project.description}</p>

        {project.highlights && project.highlights.length > 0 && (
          <ul className="mt-4 space-y-1.5" aria-label={project.highlightsTitle ?? t.highlights}>
            {project.highlights.slice(0, 4).map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-[0.8125rem] text-fg/85">
                <span aria-hidden className="h-px w-2.5 shrink-0 bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        )}

        <ul className="mt-5 mb-6 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, MAX_TAGS).map((tech) => (
            <li key={tech}>
              <Tag>{tech}</Tag>
            </li>
          ))}
          {extraTags > 0 && (
            <li>
              <Tag className="text-subtle">+{extraTags}</Tag>
            </li>
          )}
        </ul>

        {repositories.length === 0 && !project.demo && (
          <p className="mt-auto flex items-center gap-1.5 border-t border-line pt-4 text-xs text-subtle">
            <Lock className="size-3.5" aria-hidden /> {t.privateCode}
          </p>
        )}
        {(repositories.length > 0 || project.demo) && (
          <div className="relative z-10 mt-auto flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-4 text-sm">
            {repositories.map((repo) => (
              <a
                key={repo.url}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title}: ${repo.label} ${dict.common.onGitHub} (${dict.common.opensInNewTab})`}
                className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-fg"
              >
                <GitHubIcon className="size-4" /> {repo.label}
              </a>
            ))}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-fg"
              >
                {t.liveDemo} <ArrowUpRight className="size-4" aria-hidden />
              </a>
            )}
          </div>
        )}
      </div>
    </SpotlightCard>
  );
}
