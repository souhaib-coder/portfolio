import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { getI18n } from "@/i18n/server";

export async function About() {
  const { dict, content } = await getI18n();
  const { profile } = content;
  return (
    <Section id="about">
      <SectionHeader id="about" tag={dict.about.tag} title={dict.about.title} />

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="font-serif text-2xl leading-snug text-fg sm:text-3xl">{profile.summary}</p>
          </Reveal>

          <Reveal delay={0.1} className="mt-12">
            <h3 className="mb-5 label-mono text-subtle">{dict.about.interests}</h3>
            <ul className="grid border-t border-line sm:grid-cols-2">
              {profile.interests.map((interest) => (
                <li key={interest} className="border-b border-line py-3 pr-4 text-[0.9375rem] text-fg">
                  {interest}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
          <h3 className="mb-5 label-mono text-subtle">{dict.about.languages}</h3>
          <dl className="border-t border-line">
            {profile.languages.map((language) => (
              <div key={language.name} className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                <dt className="text-[0.9375rem] text-fg">{language.name}</dt>
                <dd className="text-sm text-muted">{language.level}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
