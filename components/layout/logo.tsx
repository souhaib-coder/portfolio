"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/locale-provider";
import { cn } from "@/lib/utils";

export function Logo({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const { locale, dict, content } = useI18n();
  return (
    <Link
      href={`/${locale}#home`}
      onClick={onNavigate}
      aria-label={`${content.profile.name}, ${dict.nav.backToTop}`}
      className={cn("group flex min-h-11 shrink-0 items-center gap-3 rounded-md", className)}
    >
      <span className="flex flex-col leading-none">
        <span className="font-display text-[0.9375rem] font-medium tracking-tight text-fg">{content.profile.name}</span>
        <span className="mt-1 font-mono text-xs tracking-[0.2em] text-subtle uppercase">{dict.nav.lab}</span>
      </span>
    </Link>
  );
}
