"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { Menu } from "lucide-react";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { Logo } from "@/components/layout/logo";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useI18n } from "@/i18n/locale-provider";
import { useActiveSection } from "@/hooks/use-active-section";
import { getSectionIndex, SPINE_TAKEOVER_PX } from "@/lib/sections";
import { cn, pad } from "@/lib/utils";

export function Navbar() {
  const { locale, dict, content } = useI18n();
  const pathname = usePathname();
  const isHome = pathname === `/${locale}`;
  const activeSection = useActiveSection(
    content.navigation.map((item) => item.sectionId),
    isHome,
  );
  const [scrolled, setScrolled] = useState(false);
  const [takenOver, setTakenOver] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const items = content.navigation;
  const position = Math.max(0, items.findIndex((item) => item.sectionId === activeSection));
  const current = items[position];
  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 16);
    setTakenOver(y > SPINE_TAKEOVER_PX);
  });

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,transform] duration-300 motion-reduce:transition-none",
          // On the home page of wide screens the Lineage Spine takes over once the reader scrolls down.
          isHome && takenOver && "lg:pointer-events-none lg:-translate-y-full",
          scrolled ? "border-b border-fg bg-ink" : "border-b border-transparent",
        )}
      >
        <nav
          aria-label={dict.nav.main}
          className="mx-auto flex h-(--nav-height) max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
        >
          <Logo />

          <ul className="hidden items-center gap-0.5 lg:flex">
            {content.navigation.map((item) => {
              const active = activeSection === item.sectionId;
              return (
                <li key={item.sectionId}>
                  <Link
                    href={`/${locale}#${item.sectionId}`}
                    aria-current={active ? "location" : undefined}
                    className={cn(
                      "relative block rounded-md px-2.5 py-2 text-[0.8125rem] whitespace-nowrap transition-colors duration-200 xl:px-3",
                      active ? "text-fg" : "text-muted hover:text-fg",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 z-0 rounded-md border border-line-strong bg-raised"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <LanguageToggle />
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={dict.nav.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid size-11 place-items-center rounded-md border border-line-strong bg-raised/60 text-fg transition-colors hover:border-accent/50 lg:hidden"
            >
              <Menu className="size-4.5" aria-hidden />
            </button>
          </div>
        </nav>

        {/* Below 1024px the Lineage Spine becomes this row: reading progress + current section, opening the full index. */}
        {isHome && current && (
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={`${dict.spine.label}: ${current.label}`}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="flex min-h-11 w-full items-center justify-between border-t border-line bg-ink px-4 py-2 text-xs text-muted sm:px-6"
            >
              <span>
                <span className="font-mono text-accent">{pad(getSectionIndex(current.sectionId) ?? position)}</span>
                <span className="ml-2 text-fg">{current.label}</span>
              </span>
              <span className="font-mono" aria-hidden>
                {position + 1} / {items.length} ▾
              </span>
            </button>
            <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="h-0.5 origin-left bg-accent" />
          </div>
        )}
      </header>

      <MobileMenu open={menuOpen} activeSection={activeSection} onClose={closeMenu} />
    </>
  );
}
