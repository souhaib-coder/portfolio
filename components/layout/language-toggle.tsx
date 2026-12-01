"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { localeNames, locales, rememberLocale, switchLocalePath, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/locale-provider";
import { cn } from "@/lib/utils";

/** Id of the section currently at the top of the viewport, to land on the same spot. */
function currentSectionId() {
  // Anchor jumps stop at scroll-padding-top, so a section just jumped to sits that far down.
  const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 88;
  let current: string | null = null;
  for (const section of document.querySelectorAll<HTMLElement>("main section[id]")) {
    if (section.getBoundingClientRect().top <= offset + 1) current = section.id;
  }
  return current;
}

/**
 * EN / FR switch. Loads the same page in the other language, anchored on the
 * section being read, and remembers the choice in a cookie read by proxy.ts.
 *
 * A full page load (rather than a client navigation) keeps a single document:
 * switching the root `[lang]` layout client-side would keep the previous
 * language's tree mounted (hidden) and duplicate every element id.
 */
export function LanguageToggle({ className }: { className?: string }) {
  const { locale, dict } = useI18n();
  const pathname = usePathname();
  const [selected, setSelected] = useState<Locale>(locale);

  function select(target: Locale) {
    if (target === selected) return;
    setSelected(target);
    rememberLocale(target);
    const section = currentSectionId();
    const url = switchLocalePath(pathname, target) + (section ? `#${section}` : "");
    window.location.assign(url);
  }

  return (
    <div
      role="group"
      aria-label={dict.toggles.language}
      className={cn("flex items-center gap-1", className)}
    >
      {locales.map((value) => {
        const active = value === selected;
        return (
          <button
            key={value}
            type="button"
            lang={value}
            aria-pressed={active}
            aria-label={localeNames[value]}
            title={localeNames[value]}
            onClick={() => select(value)}
            className={cn(
              "h-11 min-w-11 px-1 text-xs uppercase sm:h-9 sm:min-w-8 transition-colors duration-200",
              active ? "font-semibold text-fg" : "text-muted hover:text-fg",
            )}
          >
            {value}
          </button>
        );
      })}
    </div>
  );
}
