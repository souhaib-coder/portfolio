"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Images } from "lucide-react";
import { SignalVisual } from "@/components/projects/signal-visual";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Tag } from "@/components/ui/tag";
import { useI18n } from "@/i18n/locale-provider";
import { SCREENSHOT_QUALITY, cn, pad } from "@/lib/utils";
import { getProjectRepositories } from "@/lib/content";
import type { Project } from "@/types";

/** Tags shown before "+n": the flagship card has room for more. */
const MAX_TAGS = 5;
const MAX_TAGS_FEATURED = 8;

interface ProjectCardProps {
  project: Project;
  index: number;
  /** X-ray: swaps the cover for the layered architecture (one switch above the grid drives every card). */
  system?: boolean;
}

/** Project card. The featured one is the flagship: twice as wide (and tall) on large screens, with its result line. */
export function ProjectCard({ project, index, system: xray = false }: ProjectCardProps) {
  const { locale, dict } = useI18n();
  const layers = project.architecture?.length ? project.architecture : null;
  const system = Boolean(layers) && xray;
  const featured = project.featured;
  const t = dict.projects;
  const maxTags = featured ? MAX_TAGS_FEATURED : MAX_TAGS;
  const extraTags = project.technologies.length - maxTags;
  const repositories = getProjectRepositories(project, t.code);
  const galleryCount = project.gallery?.length ?? 0;

  return (
    <SpotlightCard className="group relative flex h-full flex-col overflow-hidden border border-line bg-surface transition-colors duration-300 hover:border-line-strong">
      {/* Mat: a faint drafting grid behind the framed screenshot. The flagship's mat grows to fill its taller card. */}
      <div
        className={cn(
          "relative aspect-[16/11] overflow-hidden border-b border-line bg-raised/50",
          featured && "lg:aspect-auto lg:min-h-[22rem] lg:flex-1",
        )}
        style={{
          backgroundImage:
            "linear-gradient(color-mix(in srgb, var(--color-line) 45%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--color-line) 45%, transparent) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      >
        {/* The print keeps the screenshots' own 16:9 shape, centred in the mat, so a cover is never cropped at the sides. */}
        <div
          aria-hidden={system || undefined}
          className={cn("absolute inset-0 flex items-center justify-center px-6 sm:px-8", featured && "lg:px-12")}
        >
          <div
            className={cn(
              "relative aspect-video w-full overflow-hidden border border-line-strong/60 bg-surface shadow-[0_10px_30px_-12px_rgb(0_0_0/0.25)] [transition:opacity_0.3s,transform_0.4s_var(--ease-out-expo)] group-hover:-translate-y-0.5 motion-reduce:transition-none",
              system ? "scale-[0.97] opacity-0" : "scale-100 opacity-100",
            )}
          >
            {project.image ? (
              <Image
                quality={SCREENSHOT_QUALITY}
                src={project.image}
                alt={`${project.title} preview`}
                fill
                sizes={featured ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                className="object-cover object-top"
              />
            ) : (
              <SignalVisual seed={index + 3} className="absolute inset-x-0 bottom-0 h-3/4 w-full opacity-80" />
            )}
          </div>
        </div>

        {layers && (
          <div
            aria-hidden={!system}
            className={cn(
              "absolute inset-0 z-10 grid content-center gap-1.5 overflow-auto bg-ink px-3 pt-10 pb-3 transition-[opacity,visibility] duration-300 motion-reduce:transition-none",
              system ? "visible opacity-100" : "invisible opacity-0",
            )}
            style={{ gridTemplateColumns: `repeat(${layers.length}, minmax(0, 1fr))` }}
          >
            {layers.map((layer, layerIndex) => (
              <div key={layerIndex} className="flex min-w-0 flex-col gap-1">
                <p className="truncate font-mono text-xs leading-[1.2] tracking-[0.1em] text-subtle uppercase">
                  <span className="text-accent">{pad(layerIndex + 1)}</span> {layer.title}
                </p>
                {layer.nodes.map((node, nodeIndex) => (
                  <p
                    key={nodeIndex}
                    title={node.detail}
                    className={cn(
                      "border bg-raised/92 px-[5px] py-1 font-mono text-xs leading-[1.25] [overflow-wrap:anywhere] text-fg",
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

        {featured && (
          <span className="absolute top-3 left-3 z-20 border border-accent bg-surface px-2.5 py-1 font-mono text-xs tracking-[0.14em] text-accent uppercase">
            {t.featuredBadge}
          </span>
        )}

        {galleryCount > 0 && !system && (
          <span className="absolute right-3 bottom-3 z-10 inline-flex items-center gap-1.5 border border-line-strong/60 bg-surface px-2 py-1 font-mono text-xs text-fg">
            <Images className="size-3.5" aria-hidden />
            <span className="sr-only">{t.screens}: </span>
            {galleryCount}
          </span>
        )}
      </div>

      <div className={cn("flex flex-col p-6", !featured && "flex-1", featured && "lg:p-8")}>
        <div className="flex items-center justify-between font-mono text-xs text-subtle">
          <span>{project.categories.map((category) => t.categories[category]).join(" · ")}</span>
          {project.year && <span>{project.year}</span>}
        </div>
        <h3 className={cn("mt-3 leading-tight font-semibold text-fg [font-stretch:80%]", featured ? "text-3xl lg:text-4xl" : "text-2xl")}>
          {project.hasCaseStudy ? (
            // Stretched link: the whole card opens the case study.
            <Link href={`/${locale}/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>
        {/* Card descriptions are written to fit two lines; the flagship's technical summary is never cut. */}
        <p className={cn("mt-2 font-serif text-base leading-relaxed text-muted", featured ? "lg:text-lg" : "line-clamp-2")}>
          {project.description}
        </p>
        {featured && project.result && (
          <p className="mt-4 border-l-2 border-accent pl-3 text-sm leading-relaxed text-fg">{project.result}</p>
        )}

        <ul className="mt-5 mb-6 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, maxTags).map((tech) => (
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

        {(repositories.length > 0 || project.demo) && (
          <div className="relative z-10 mt-auto flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-2 text-sm">
            {repositories.map((repo) => (
              <a
                key={repo.url}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title}: ${repo.label} ${dict.common.onGitHub} (${dict.common.opensInNewTab})`}
                className="inline-flex min-h-11 items-center gap-1.5 text-muted transition-colors hover:text-fg sm:min-h-9"
              >
                <GitHubIcon className="size-4" /> {repo.label}
              </a>
            ))}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 text-muted transition-colors hover:text-fg sm:min-h-9"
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
