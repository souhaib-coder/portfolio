import { BadgeCheck } from "lucide-react";
import { CertificationGrid } from "@/components/certifications/certification-grid";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { getI18n } from "@/i18n/server";

export async function Certifications() {
  const { dict, content } = await getI18n();
  const t = dict.certifications;
  const { certifications } = content;

  return (
    <Section id="certifications">
      <SectionHeader id="certifications" tag={t.tag} title={t.title} />

      {certifications.length > 0 ? (
        <CertificationGrid certifications={certifications} />
      ) : (
        <Reveal>
          <div className="flex flex-col items-start gap-5 panel p-8 sm:flex-row sm:items-center sm:p-10">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-line-strong bg-raised text-accent">
              <BadgeCheck className="size-5" aria-hidden />
            </span>
            <div>
              <p className="text-lg font-medium text-fg">{t.emptyTitle}</p>
              <p className="mt-1 text-sm text-muted">{t.emptyText}</p>
            </div>
          </div>
        </Reveal>
      )}
    </Section>
  );
}
