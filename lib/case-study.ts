import type { CaseStudy, CaseStudySection, Project } from "@/types";

export function isSectionFilled(section: CaseStudySection, project: Project) {
  switch (section.kind) {
    case "text":
      return section.body.length > 0;
    case "features":
      return section.groups.length > 0;
    case "stack":
      return section.items.length > 0;
    case "gallery":
      return Boolean(project.gallery?.length);
    default:
      return true;
  }
}

export function getRenderableCaseStudySections(study: CaseStudy | null | undefined, project: Project) {
  return study?.sections.filter((section) => isSectionFilled(section, project)) ?? [];
}
