import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowDown, ArrowRight, Download, MapPin, Mouse } from "lucide-react";
import { SocialIcon } from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button";
import { getI18n } from "@/i18n/server";
import { getAvailableSocials, socialLinkProps } from "@/lib/content";

const delay = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` });

const stack = [
  { name: "Python", symbol: "Py" },
  { name: "FastAPI", symbol: "Fa" },
  { name: "PostgreSQL", symbol: "Pg" },
  { name: "Docker", symbol: "Do" },
];

/** Personal introduction, availability and portfolio entry points. */
export async function Hero() {
  const { locale, dict, content } = await getI18n();
  const { profile } = content;

  const rail = getAvailableSocials().filter(
    (link) => link.platform === "linkedin" || link.platform === "github" || link.platform === "email",
  );

  return (
    <section id="home" aria-labelledby="home-title" className="relative isolate flex min-h-svh flex-col overflow-hidden">
      {/* A quiet editorial backdrop keeps attention on the introduction and portrait. */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-fade-edges" />
        <div className="absolute top-[-20%] right-[-10%] size-[720px] rounded-full bg-accent/[0.07] blur-[140px]" />
        <div className="absolute bottom-[-30%] left-[-15%] size-[560px] rounded-full bg-violet/[0.05] blur-[140px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-4 pt-[calc(var(--nav-height)+2.5rem)] sm:px-6 lg:grid-cols-[2.5rem_minmax(0,1fr)_minmax(0,23.75rem)] lg:gap-12 lg:px-8">
        {/* Vertical social rail (desktop) */}
        <ul aria-label="Social links" className="hidden animate-fade-in flex-col items-center gap-6 lg:flex" style={delay(0.2)}>
          {rail.map((link) => (
            <li key={link.platform}>
              <a
                href={link.href}
                aria-label={link.label}
                className="block text-muted transition-colors hover:text-accent"
                {...socialLinkProps(link.platform)}
              >
                <SocialIcon platform={link.platform} className="size-5" />
              </a>
            </li>
          ))}
        </ul>

        {/* Intro text */}
        <div className="py-10 text-center sm:py-14 lg:text-left">
          <p className="mx-auto mb-6 inline-flex items-center gap-2.5 rounded-full border border-success/20 bg-success/5 px-3.5 py-2 text-left text-xs font-medium text-fg sm:text-sm lg:mx-0">
            <span aria-hidden className="size-2 shrink-0 animate-pulse-dot rounded-full bg-success" />
            {profile.availability.label}
          </p>
          <h1
            id="home-title"
            className="font-display text-6xl leading-[0.92] font-bold tracking-[-0.055em] text-fg sm:text-7xl lg:text-8xl"
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="block animate-reveal-up" style={delay(0.05)}>
                {profile.firstName}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="block animate-reveal-up" style={delay(0.12)}>
                {profile.lastName}
              </span>
            </span>
          </h1>

          <div className="mt-6 flex animate-fade-in flex-col items-center gap-3 lg:items-start" style={delay(0.18)}>
            <p className="max-w-2xl text-xl leading-snug font-medium tracking-tight text-accent sm:text-2xl">{profile.tagline}</p>
            <p className="text-sm text-muted sm:text-base">{profile.headline}</p>
          </div>

          <p className="mt-4 flex items-center justify-center gap-2 text-sm text-subtle lg:justify-start">
            <MapPin className="size-4 text-accent" aria-hidden /> {profile.location}
          </p>

          <div className="mt-7 flex animate-fade-in flex-wrap justify-center gap-3 lg:justify-start" style={delay(0.25)}>
            <ButtonLink href={`/${locale}#projects`} size="lg">
              {dict.hero.explore} <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            {profile.cvPath && (
              <ButtonLink href={profile.cvPath} variant="secondary" size="lg" download>
                <Download className="size-4" aria-hidden /> {dict.hero.downloadCv}
              </ButtonLink>
            )}
          </div>

          <div
            className="mt-8 flex animate-fade-in items-center justify-center gap-3 lg:justify-start"
            style={delay(0.65)}
          >
            <span className="label-mono text-subtle">{dict.hero.stack}</span>
            <span aria-hidden className="text-subtle">
              |
            </span>
            <ul aria-label={dict.hero.stack} className="flex items-center gap-2.5">
              {stack.map((item) => (
                <li
                  key={item.name}
                  title={item.name}
                  className="flex size-11 items-center justify-center rounded-lg border border-line bg-raised font-mono text-sm text-muted transition-colors hover:border-accent/50 hover:text-accent"
                >
                  {item.symbol}
                </li>
              ))}
            </ul>
          </div>

          {/* Social row (mobile / tablet) */}
          {rail.length > 0 && (
            <ul aria-label="Social links" className="mt-8 flex items-center justify-center gap-6 lg:hidden">
              {rail.map((link) => (
                <li key={link.platform}>
                  <a
                    href={link.href}
                    aria-label={link.label}
                    className="block text-muted transition-colors hover:text-accent"
                    {...socialLinkProps(link.platform)}
                  >
                    <SocialIcon platform={link.platform} className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Organic blob portrait */}
        {profile.photo && <BlobPortrait src={profile.photo} name={profile.name} />}
      </div>

      {/* Scroll hint */}
      <div className="mx-auto w-full max-w-6xl animate-fade-in px-4 pb-10 sm:px-6 lg:px-8" style={delay(0.7)}>
        <Link
          href={`/${locale}#about`}
          className="mx-auto flex w-fit items-center gap-2.5 font-mono text-xs tracking-[0.2em] text-muted uppercase transition-colors hover:text-accent"
        >
          <Mouse className="size-5" aria-hidden />
          {dict.hero.scrollDown}
          <ArrowDown className="size-4 animate-bounce text-accent" aria-hidden />
        </Link>
      </div>
    </section>
  );
}

/** Organic blob portrait with the reference's morph + float animation. */
function BlobPortrait({ src, name }: { src: string; name: string }) {
  return (
    <figure className="animate-fade-in pb-10 lg:pb-0" style={delay(0.35)}>
      <style>{`
        .ref-blob-float { animation: ref-float 6s ease-in-out infinite; }
        .ref-blob-morph { animation: ref-morph 6s ease-in-out infinite; border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
        @keyframes ref-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes ref-morph {
          0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
          50% { border-radius: 40% 60% 70% 30% / 50% 60% 30% 60%; }
        }
      `}</style>
      <div className="ref-blob-float relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[380px]">
        <div className="ref-blob-morph relative size-full overflow-hidden bg-raised">
          {/* unoptimized: serves /images/... directly so ad-blockers never block the portrait */}
          <Image
            src={src}
            alt={name}
            width={760}
            height={760}
            sizes="(min-width: 1024px) 380px, 70vw"
            className="size-full object-cover object-top"
            priority
            unoptimized
          />
        </div>
        <div
          aria-hidden
          className="ref-blob-morph pointer-events-none absolute -inset-1 border-2 border-accent/40 [box-shadow:0_0_20px_rgb(45_226_255/0.25),inset_0_0_20px_rgb(45_226_255/0.15)]"
        />
      </div>
    </figure>
  );
}
