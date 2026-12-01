import { caseStudies } from "@/data/case-studies";
import { certifications } from "@/data/certifications";
import { education } from "@/data/education";
import { experiences } from "@/data/experience";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { engineeringDomains, techStack } from "@/data/skills";
import { socials } from "@/data/socials";
import { localize, type Locale } from "@/i18n/config";
import type { Project, ProjectData, SocialLink } from "@/types";

/**
 * Production rule: a project ships only once it has screenshots (a visible interface).
 * `next dev` (NODE_ENV=development) keeps every project, so work in progress stays visible locally;
 * `next build` / Vercel (NODE_ENV=production) leaves it out of the grid, its page and the sitemap.
 */
const publishedProjects =
  process.env.NODE_ENV === "production" ? projects.filter((project) => (project.gallery?.length ?? 0) > 0) : projects;

/** Projects without their own `architecture` reuse the layers of their case study. */
function withArchitecture(list: ProjectData[]): ProjectData[] {
  return list.map((project) => {
    if (project.architecture) return project;
    const study = caseStudies.find((entry) => entry.slug === project.slug);
    const section = study?.sections.find((entry) => entry.kind === "architecture");
    return section?.kind === "architecture" && section.layers.length > 0 ? { ...project, architecture: section.layers } : project;
  });
}

/**
 * Read-side access to `data/`, resolved for one locale.
 * Components never read raw (bilingual) data themselves.
 */
function build(locale: Locale) {
  return {
    locale,
    profile: localize(profile, locale),
    navigation: localize(navigation, locale),
    experiences: localize(experiences, locale),
    projects: localize(withArchitecture(publishedProjects), locale),
    caseStudies: localize(caseStudies, locale),
    certifications: localize(certifications, locale),
    education: localize(education, locale),
    engineeringDomains: localize(engineeringDomains, locale),
    techStack: localize(techStack, locale),
  };
}

export type Content = ReturnType<typeof build>;

const cache = new Map<Locale, Content>();

export function getContent(locale: Locale): Content {
  let content = cache.get(locale);
  if (!content) {
    content = build(locale);
    cache.set(locale, content);
  }
  return content;
}

export function getProject(content: Content, slug: string) {
  return content.projects.find((project) => project.slug === slug) ?? null;
}

export function getCaseStudy(content: Content, slug: string) {
  return content.caseStudies.find((study) => study.slug === slug) ?? null;
}

/** Slugs with both a project and a case study (locale-independent). */
export function getCaseStudySlugs() {
  return caseStudies.filter((study) => publishedProjects.some((project) => project.slug === study.slug)).map((study) => study.slug);
}

/** Every public repository of a project: the `repositories` list, or the single `github` link. */
export function getProjectRepositories(project: Project, codeLabel: string) {
  if (project.repositories?.length) return project.repositories;
  return project.github ? [{ label: codeLabel, url: project.github }] : [];
}

export type AvailableSocialLink = SocialLink & { href: string };

export function getAvailableSocials(): AvailableSocialLink[] {
  return socials.filter((social): social is AvailableSocialLink => Boolean(social.href));
}

/** Web profiles open in a new tab; mailto: and tel: links don't. */
export function socialLinkProps(platform: SocialLink["platform"]) {
  return platform === "email" || platform === "phone" ? {} : { target: "_blank", rel: "noopener noreferrer" };
}

export function getSocial(platform: SocialLink["platform"]) {
  return socials.find((social) => social.platform === platform) ?? null;
}

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9+#]/g, "");

type TechUsage = { projects: Project[]; experiences: Content["experiences"] };
const usageCache = new WeakMap<Content, Map<string, TechUsage>>();

function getUsageIndex(content: Content) {
  let index = usageCache.get(content);
  if (index) return index;

  index = new Map<string, TechUsage>();
  const ensure = (key: string) => {
    let entry = index!.get(key);
    if (!entry) {
      entry = { projects: [], experiences: [] };
      index!.set(key, entry);
    }
    return entry;
  };

  for (const project of content.projects) {
    for (const tech of project.technologies) {
      ensure(normalize(tech)).projects.push(project);
    }
  }
  for (const experience of content.experiences) {
    for (const tech of experience.technologies) {
      ensure(normalize(tech)).experiences.push(experience);
    }
  }

  usageCache.set(content, index);
  return index;
}

/** Where a technology is actually used, derived from projects and experience in O(1). */
export function getTechnologyUsage(content: Content, technology: string): TechUsage {
  return getUsageIndex(content).get(normalize(technology)) ?? { projects: [], experiences: [] };
}
