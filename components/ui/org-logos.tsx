import Image from "next/image";
import { cn } from "@/lib/utils";

const COMPANY_LOGOS: Record<string, { src: string; alt: string }> = {
  cgi: { src: "/logos/cgi.png", alt: "CGI logo" },
  danone: { src: "/logos/danone.png", alt: "Danone logo" },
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

  if (key.includes("umnia")) {
    return (
      <span
        aria-hidden
        className={cn(
          "inline-flex h-10 shrink-0 items-center gap-2 rounded-xl border border-[#10b981]/30 bg-[#10b981]/10 px-3",
          className,
        )}
      >
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none">
          <path d="M12 2.5L19.5 6.8V15.2L12 19.5L4.5 15.2V6.8L12 2.5Z" stroke="#10b981" strokeWidth="1.75" />
          <path
            d="M8.5 9V13.2C8.5 15 10 16.2 12 16.2C14 16.2 15.5 15 15.5 13.2V9"
            stroke="#10b981"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
        <span className="font-mono text-xs font-semibold tracking-wider text-[#10b981]">UMNIA</span>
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
