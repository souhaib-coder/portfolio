/**
 * "[NN]" index of each home page section, keyed by section id.
 * Shared by `SectionHeader` and the lineage spine so both always agree.
 */
export const sectionIndex = {
  home: 0,
  about: 1,
  experience: 2,
  projects: 3,
  "tech-stack": 4,
  skills: 4,
  certifications: 6,
  education: 7,
  "building-in-public": 8,
  contact: 9,
} as const satisfies Record<string, number>;

export type SectionId = keyof typeof sectionIndex;

export function getSectionIndex(id: string): number | undefined {
  return (sectionIndex as Record<string, number>)[id];
}
