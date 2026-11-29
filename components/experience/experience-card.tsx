"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CompanyLogo } from "@/components/ui/org-logos";
import { TagList } from "@/components/ui/tag";
import { useI18n } from "@/i18n/locale-provider";
import { formatDateRange, formatDuration } from "@/lib/utils";
import type { Experience } from "@/types";

/**
 * Timeline entry. Everything a recruiter needs is visible at once:
 * role, what was delivered, results and stack. The technical deep dive
 * lives in the linked case study, so it isn't repeated here.
 */
export function ExperienceCard({ experience }: { experience: Experience }) {
  const { locale, dict } = useI18n();
  const t = dict.experience;
  const duration = formatDuration(experience.start, experience.end, locale);

  return (
    <div className="relative grid gap-4 pb-10 pl-10 md:grid-cols-4 md:gap-10 md:pl-0">
      <div className="md:pr-10 md:text-right">
        <p className="font-mono text-sm text-fg">{formatDateRange(experience.start, experience.end, locale)}</p>
        {duration && <p className="mt-1 font-mono text-xs text-subtle">{duration}</p>}
      </div>

      {/* Timeline node */}
      <span aria-hidden className="absolute top-1 left-0 grid size-[15px] place-items-center md:left-[25%]">
        <span className="absolute size-[15px] rounded-full bg-accent/20" />
        <span className="size-[7px] rounded-full bg-accent shadow-[0_0_12px_2px_rgb(45_226_255/0.6)]" />
      </span>

      <article className="panel p-6 transition-colors duration-300 hover:border-line-strong sm:p-8 md:col-span-3 md:ml-10">
        <p className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[0.6875rem] text-accent">
            {t.types[experience.type]}
          </span>
          {experience.team && <span className="font-mono text-xs text-subtle">{experience.team}</span>}
          {experience.location && <span className="font-mono text-xs text-subtle">{experience.location}</span>}
        </p>
        <h3 className="mt-4 flex flex-wrap items-center gap-3.5">
          <CompanyLogo company={experience.company} />
          <span className="font-display text-2xl font-medium tracking-tight text-fg sm:text-3xl">{experience.company}</span>
        </h3>
        <p className="mt-2 text-base text-muted sm:text-lg">
          <span className="text-fg/90">{experience.role}</span> · {experience.title}
        </p>

        {experience.responsibilities.length > 0 && (
          <ul className="mt-6 space-y-2.5" aria-label={t.responsibilities}>
            {experience.responsibilities.map((item) => (
              <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed text-muted">
                <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        )}

        {experience.results.length > 0 && (
          <ul className="mt-5 space-y-2.5" aria-label={t.results}>
            {experience.results.map((item) => (
              <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed text-fg">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-success" />
                {item}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6">
          <TagList items={experience.technologies} />
        </div>

        {experience.projectSlug && (
          <Link
            href={`/${locale}/projects/${experience.projectSlug}`}
            className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent"
          >
            {t.readCaseStudy}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        )}
      </article>
    </div>
  );
}
