"use client";

import Image from "next/image";
import { ArrowUpRight, FileText } from "lucide-react";
import { IssuerMark } from "@/components/certifications/issuer-mark";
import { useI18n } from "@/i18n/locale-provider";
import { formatPartialDate } from "@/lib/utils";
import type { Certification } from "@/types";

const isImage = (path?: string) => Boolean(path && /\.(png|jpe?g|webp|avif)$/i.test(path));

/** Compact one-line certification entry: logo, title, issuer · date, verify link. */
export function CertificationCard({ certification }: { certification: Certification }) {
  const { locale, dict } = useI18n();
  const t = dict.certifications;
  const logo = certification.image ?? (isImage(certification.certificateFile) ? certification.certificateFile : undefined);

  return (
    <article className="flex h-full items-center gap-4 rounded-2xl border border-line bg-surface/80 p-4 transition-colors duration-300 hover:border-line-strong">
      {logo ? (
        <span className="relative h-12 w-20 shrink-0 overflow-hidden rounded-xl border border-line bg-[#0f1724]">
          <Image src={logo} alt="" fill sizes="80px" className="object-contain p-1.5" />
        </span>
      ) : (
        <IssuerMark issuer={certification.issuer} />
      )}
      <div className="min-w-0 flex-1">
        <h3 className="text-[0.9375rem] leading-snug font-medium tracking-tight text-fg">{certification.title}</h3>
        <p className="mt-0.5 text-xs text-muted">
          {certification.issuer}
          {certification.date && (
            <>
              {" · "}
              <time dateTime={certification.date}>{formatPartialDate(certification.date, locale)}</time>
            </>
          )}
        </p>
      </div>
      {certification.credentialUrl ? (
        <a
          href={certification.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          title={t.verify}
          aria-label={`${t.verify}: ${certification.title} (${dict.common.opensInNewTab})`}
          className="grid size-9 shrink-0 place-items-center rounded-full border border-line-strong text-muted transition-colors hover:border-accent/50 hover:text-accent"
        >
          <ArrowUpRight className="size-4" aria-hidden />
        </a>
      ) : certification.certificateFile ? (
        <a
          href={certification.certificateFile}
          target="_blank"
          rel="noopener noreferrer"
          title={t.viewCertificate}
          aria-label={`${t.viewCertificate}: ${certification.title} (${dict.common.opensInNewTab})`}
          className="grid size-9 shrink-0 place-items-center rounded-full border border-line-strong text-muted transition-colors hover:border-accent/50 hover:text-accent"
        >
          <FileText className="size-4" aria-hidden />
        </a>
      ) : null}
    </article>
  );
}
