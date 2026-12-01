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
  certifications: 5,
  education: 6,
  contact: 7,
} as const satisfies Record<string, number>;

/** Scroll depth (px) past which the Lineage Spine replaces the header on wide screens. */
export const SPINE_TAKEOVER_PX = 420;

export type SectionId = keyof typeof sectionIndex;

export function getSectionIndex(id: string): number | undefined {
  return (sectionIndex as Record<string, number>)[id];
}
