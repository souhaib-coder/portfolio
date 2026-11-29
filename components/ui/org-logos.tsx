import Image from "next/image";
import { cn } from "@/lib/utils";

const COMPANY_LOGOS: Record<string, { src: string; alt: string }> = {
  cgi: { src: "/logos/cgi.png", alt: "CGI logo" },
  danone: { src: "/logos/danone.png", alt: "Danone logo" },
  "umnia bank": { src: "/logos/umniabank.png", alt: "UMNIA Bank logo" },
};

const SCHOOL_LOGOS: Record<string, { src: string; alt: string }> = {
  ensaj: { src: "/logos/ensaj.jpeg", alt: "ENSAJ logo" },
  "ihsane 1": { src: "/logos/ihsane.png", alt: "École IHSANE 1 logo" },
};

/**
 * Displays downloaded company logos from `public/logos/`, with a clean fallback badge when no raster asset is available.
 */
export function CompanyLogo({ company, className }: { company: string; className?: string }) {
  const key = company.trim().toLowerCase();
  const asset = COMPANY_LOGOS[key];

  if (asset) {
    return (
      <span
        className={cn(
          "inline-flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line-strong bg-white p-1.5",
          className,
        )}
      >
        <Image src={asset.src} alt={asset.alt} width={32} height={32} className="size-full object-contain" />
      </span>
    );
  }

  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-raised font-mono text-xs font-semibold text-accent",
        className,
      )}
    >
      {company.slice(0, 3).toUpperCase()}
    </span>
  );
}

/** Displays downloaded school logos from `public/logos/`. */
export function SchoolLogo({ shortName, featured = false, className }: { shortName?: string; featured?: boolean; className?: string }) {
  const key = (shortName ?? "").trim().toLowerCase();
  const asset = SCHOOL_LOGOS[key];
  const sizeClass = featured ? "size-14 rounded-2xl p-1.5" : "size-11 rounded-xl p-1";

  if (!asset) return null;

  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center overflow-hidden border border-line-strong bg-white",
        sizeClass,
        className,
      )}
    >
      <Image
        src={asset.src}
        alt={asset.alt}
        width={featured ? 48 : 36}
        height={featured ? 48 : 36}
        className="size-full object-contain"
      />
    </span>
  );
}
