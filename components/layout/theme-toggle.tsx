"use client";

import { useSyncExternalStore, type MouseEvent } from "react";
import { useI18n } from "@/i18n/locale-provider";
import { applyTheme, DEFAULT_THEME, readTheme, subscribeToTheme, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

/**
 * One-button dark/light switch (◐). Where supported, the new theme is revealed
 * as a circle growing from the button (View Transitions API).
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { dict } = useI18n();
  const theme = useSyncExternalStore(subscribeToTheme, readTheme, () => DEFAULT_THEME);
  const next: Theme = theme === "dark" ? "light" : "dark";
  const label = next === "dark" ? dict.toggles.dark : dict.toggles.light;

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduceMotion) {
      applyTheme(next);
      return;
    }

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    document
      .startViewTransition(() => applyTheme(next))
      .ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 550, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn("grid size-11 place-items-center sm:size-9 text-base text-fg transition-colors hover:text-accent", className)}
    >
      <span aria-hidden>◐</span>
    </button>
  );
}
