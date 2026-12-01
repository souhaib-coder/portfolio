"use client";

import { useState } from "react";
import { CertificationCard } from "@/components/certifications/certification-card";
import { FilterBar } from "@/components/ui/filter-bar";
import { Reveal } from "@/components/ui/reveal";
import { useI18n } from "@/i18n/locale-provider";
import { cn } from "@/lib/utils";
import type { Certification, CertificationCategory } from "@/types";

const FILTERS: CertificationCategory[] = ["AI / ML", "Data", "Cloud", "Programming", "Other"];
/** Cards shown on phones before "Show all" (larger screens show every card). */
const MOBILE_INITIAL = 4;

/** Category filter (no "All": the section opens on Cloud), then the cards newest first (undated ones last). */
export function CertificationGrid({ certifications }: { certifications: Certification[] }) {
  const { dict } = useI18n();
  const t = dict.certifications;
  const [filter, setFilter] = useState<CertificationCategory>("Cloud");
  const [showAll, setShowAll] = useState(false);

  const sorted = [...certifications].sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
  const visible = sorted.filter((cert) => cert.category === filter);
  const counts = Object.fromEntries(
    FILTERS.map((option) => [option, certifications.filter((c) => c.category === option).length]),
  ) as Record<CertificationCategory, number>;

  return (
    <Reveal>
      <FilterBar
        label={t.filterLabel}
        options={FILTERS}
        value={filter}
        onChange={setFilter}
        counts={counts}
        getLabel={(option) => t.categories[option]}
        className="mb-8"
      />
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map((certification, index) => (
          <li key={`${certification.issuer}-${certification.title}`} className={cn(!showAll && index >= MOBILE_INITIAL && "hidden sm:block")}>
            <CertificationCard certification={certification} />
          </li>
        ))}
      </ul>
      {visible.length > MOBILE_INITIAL && (
        <div className="mt-6 flex justify-center sm:hidden">
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll((value) => !value)}
            className="inline-flex min-h-11 items-center border border-fg px-5 text-sm font-medium text-fg transition-colors hover:bg-fg hover:text-ink"
          >
            {showAll ? t.showLess : t.showAll(visible.length)}
          </button>
        </div>
      )}
    </Reveal>
  );
}
