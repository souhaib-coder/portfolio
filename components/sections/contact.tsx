import { ArrowUpRight, MapPin } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { SocialIcon } from "@/components/ui/brand-icons";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { getI18n } from "@/i18n/server";
import { getAvailableSocials, socialLinkProps } from "@/lib/content";

export async function Contact() {
  const { dict, content } = await getI18n();
  const t = dict.contact;
  const { profile } = content;
  const channels = getAvailableSocials();

  return (
    <Section id="contact">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SectionHeader id="contact" tag={t.tag} title={t.title} description={profile.lookingFor} className="mb-0 sm:mb-0" />

          <ul className="mt-10 divide-y divide-line border-y border-line">
            {channels.map((channel) => (
              <li key={channel.platform}>
                <a
                  href={channel.href}
                  {...socialLinkProps(channel.platform)}
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <span className="flex items-center gap-4">
                    <SocialIcon platform={channel.platform} className="size-4.5 text-subtle transition-colors group-hover:text-accent" />
                    <span>
                      <span className="block label-mono text-subtle">{channel.label}</span>
                      <span className="mt-1 block text-fg transition-colors group-hover:text-accent">
                        {channel.handle ?? channel.href.replace(/^mailto:/, "")}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className="size-4 text-subtle transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
            <li className="flex items-center gap-4 py-4">
              <MapPin className="size-4.5 text-subtle" aria-hidden />
              <span>
                <span className="block label-mono text-subtle">{t.location}</span>
                <span className="mt-1 block text-fg">{profile.location}</span>
              </span>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
