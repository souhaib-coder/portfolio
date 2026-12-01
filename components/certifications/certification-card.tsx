"use client";

import Image from "next/image";
import { CertificationActions } from "@/components/certifications/certification-actions";
import { TagList } from "@/components/ui/tag";
import { useI18n } from "@/i18n/locale-provider";
import { formatPartialDate } from "@/lib/utils";
import type { Certification } from "@/types";

const isImage = (path?: string) => Boolean(path && /\.(png|jpe?g|webp|avif)$/i.test(path));

/** Certification card: badge or certificate on a paper mat, then title, issuer · date, skills, ID and links. */
export function CertificationCard({ certification }: { certification: Certification }) {
  const { locale, dict } = useI18n();
  const t = dict.certifications;
  const preview = certification.image ?? (isImage(certification.certificateFile) ? certification.certificateFile : undefined);

  return (
    <article className="flex h-full flex-col border border-line bg-surface transition-colors duration-300 hover:border-line-strong">
      {/* Fixed paper mat in both themes: badges and certificates are drawn for a light ground. */}
      <div className="relative aspect-[16/10] border-b border-line bg-[#fbf6f0] p-4 sm:px-10 sm:py-8">
        {preview && (
          <div className="relative size-full">
            <Image src={preview} alt="" fill sizes="(min-width: 1280px) 18rem, 45vw" className="object-contain" />
          </div>
        )}
        <span className="absolute top-3 right-3 hidden border border-[#e2cdbb] bg-[#fff8f1] px-2 py-0.5 font-mono text-xs tracking-wider text-[#5e5650] uppercase sm:block">
          {t.categories[certification.category]}
        </span>
      </div>

      {/* Phones show two compact cards per row: title, issuer and the link; details from 640px up. */}
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <h3 className="text-base leading-tight sm:text-xl font-semibold text-fg [font-stretch:80%]">{certification.title}</h3>
        <p className="mt-1.5 text-xs text-muted sm:text-sm">
          {certification.issuer}
          {certification.date && (
            <>
              {" · "}
              <time dateTime={certification.date}>{formatPartialDate(certification.date, locale)}</time>
            </>
          )}
        </p>
        {certification.skills.length > 0 && <TagList items={certification.skills} className="mt-4 hidden sm:flex" />}
        {certification.credentialId && (
          <p className="mt-4 hidden font-mono text-xs break-all text-subtle sm:block">
            {t.credentialId} · {certification.credentialId}
          </p>
        )}
        <div className="mt-auto pt-4 sm:pt-6">
          <CertificationActions certification={certification} />
        </div>
      </div>
    </article>
  );
}
