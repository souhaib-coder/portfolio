import { CertificationCard } from "@/components/certifications/certification-card";
import { Reveal } from "@/components/ui/reveal";
import type { Certification } from "@/types";

/** Compact list: one line per certification, two columns on large screens. */
export function CertificationGrid({ certifications }: { certifications: Certification[] }) {
  return (
    <Reveal>
      <ul className="grid gap-3 lg:grid-cols-2">
        {certifications.map((certification) => (
          <li key={`${certification.issuer}-${certification.title}`}>
            <CertificationCard certification={certification} />
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
