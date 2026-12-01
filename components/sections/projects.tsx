import { ArrowUpRight } from "lucide-react";
import { ProjectGrid } from "@/components/projects/project-grid";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { projectFilters } from "@/data/projects";
import { getI18n } from "@/i18n/server";
import { getSocial } from "@/lib/content";

export async function Projects() {
  const { dict, content } = await getI18n();
  const t = dict.projects;
  const github = getSocial("github");
  // The featured project leads the grid, marked by its badge; its live trace lives on its case study page.
  const projects = [...content.projects].sort((a, b) => Number(b.featured) - Number(a.featured));

  return (
    <Section id="projects">
      <SectionHeader id="projects" tag={t.tag} title={t.title} />

      <div>
        <Reveal className="-mt-4 mb-6 flex justify-end">
          {github?.href && (
            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 sm:min-h-6 items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
            >
              {t.moreOnGitHub} <ArrowUpRight className="size-4" aria-hidden />
            </a>
          )}
        </Reveal>
        <ProjectGrid projects={projects} filters={projectFilters} />
      </div>
    </Section>
  );
}
