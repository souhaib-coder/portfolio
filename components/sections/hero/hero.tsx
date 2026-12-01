import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { SocialIcon } from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button";
import { getI18n } from "@/i18n/server";
import { getAvailableSocials, socialLinkProps } from "@/lib/content";

/** Opening page of the monograph: who, what, a portrait, and verified facts. */
export async function Hero() {
  const { locale, dict, content } = await getI18n();
  const { profile } = content;
  const school = content.education.find((entry) => entry.kind === "degree");

  const socials = getAvailableSocials().filter(
    (link) => link.platform === "linkedin" || link.platform === "github" || link.platform === "email",
  );

  return (
    <section id="home" aria-labelledby="home-title" className="relative">
      <div className="mx-auto w-full max-w-7xl px-4 pt-[calc(var(--nav-height)+3.5rem)] pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
          <div className="min-w-0">
            <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
              <span className="font-medium text-fg">{profile.role}</span>
              {school?.shortName && <span>{school.shortName}</span>}
              <span>{profile.location}</span>
            </p>

            <h1 id="home-title" className="mt-5 text-[clamp(4.5rem,15vw,11rem)] leading-[0.84] font-extrabold text-fg [font-stretch:62%]">
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="block animate-reveal-up">{profile.firstName}</span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="block animate-reveal-up [animation-delay:0.08s]">{profile.lastName}</span>
              </span>
            </h1>

            <p className="mt-8 max-w-[24ch] font-serif text-2xl leading-snug text-fg sm:text-3xl">{profile.tagline}</p>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href={`/${locale}#projects`} size="lg">
                {dict.hero.explore} <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              {profile.cvPath && (
                <ButtonLink href={profile.cvPath} variant="secondary" size="lg" download>
                  <Download className="size-4" aria-hidden /> {dict.hero.downloadCv}
                </ButtonLink>
              )}
              {socials.length > 0 && (
                <ul aria-label={dict.common.socialLinks} className="flex items-center gap-6">
                  {socials.map((link) => (
                    <li key={link.platform}>
                      <a
                        href={link.href}
                        aria-label={link.label}
                        className="-m-3 block p-3 text-muted transition-colors hover:text-fg"
                        {...socialLinkProps(link.platform)}
                      >
                        <SocialIcon platform={link.platform} className="size-5" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Cut-out on a transparent background, fading out at the waist: the page itself is the backdrop. */}
          {profile.photo && (
            <Image
              src={profile.photo}
              alt={profile.name}
              width={714}
              height={893}
              sizes="(min-width: 1024px) 26rem, 80vw"
              quality={90}
              className="mx-auto w-full max-w-[26rem]"
              priority
            />
          )}
        </div>

        <dl className="mt-12 grid grid-cols-2 border-t border-fg">
          {profile.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col border-b border-line py-4 pr-5 lg:border-b-0">
              {/* dt first for assistive tech; shown under the value. */}
              <dt className="order-2 mt-1 text-sm text-muted">{fact.label}</dt>
              <dd className="order-1 text-2xl font-bold text-fg [font-stretch:75%] sm:text-3xl">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
