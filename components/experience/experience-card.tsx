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
        <span className="size-[7px] rounded-full bg-accent" />
      </span>

      {/* Same anatomy as the project and certification cards: a ruled header, then the body. */}
      <article className="border border-line bg-surface transition-colors duration-300 hover:border-line-strong md:col-span-3 md:ml-10">
        <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line px-6 py-4 sm:px-8">
          <h3 className="flex items-center gap-3">
            <CompanyLogo company={experience.company} />
            <span className="text-3xl leading-tight font-semibold text-fg [font-stretch:80%]">{experience.company}</span>
          </h3>
          <p className="font-mono text-xs tracking-[0.12em] text-subtle uppercase">
            {[t.types[experience.type], experience.team, experience.location].filter(Boolean).join(" · ")}
          </p>
        </header>

        <div className="p-6 sm:p-8">
          <p className="text-base sm:text-lg">
            <span className="font-medium text-fg">{experience.role}</span>
            <span className="text-muted"> · {experience.title}</span>
          </p>

          {experience.responsibilities.length > 0 && (
            <ul className="mt-5 space-y-2.5" aria-label={t.responsibilities}>
              {experience.responsibilities.map((item) => (
                <li key={item} className="flex gap-3 font-serif text-base leading-relaxed text-muted">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          )}

          {experience.results.length > 0 && (
            <ul className="mt-5 space-y-2.5" aria-label={t.results}>
              {experience.results.map((item) => (
                <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed text-fg">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-fg" />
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
              className="group mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent sm:min-h-6"
            >
              {t.readCaseStudy}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          )}
        </div>
      </article>
    </div>
  );
}
