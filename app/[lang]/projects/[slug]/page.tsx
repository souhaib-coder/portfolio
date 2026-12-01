import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CaseStudySectionBody } from "@/components/projects/case-study-section";
import { CaseStudyToc } from "@/components/projects/case-study-toc";
import { InterfaceTour } from "@/components/projects/interface-tour";
import { ButtonLink } from "@/components/ui/button";
import { TagList } from "@/components/ui/tag";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getI18n } from "@/i18n/server";
import { getRenderableCaseStudySections } from "@/lib/case-study";
import { getCaseStudy, getCaseStudySlugs, getContent, getProject } from "@/lib/content";
import { serializeJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { SCREENSHOT_QUALITY, cn } from "@/lib/utils";

export function generateStaticParams() {
  return getCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = hasLocale(lang) ? lang : defaultLocale;
  const dict = getDictionary(locale);
  const content = getContent(locale);
  const project = getProject(content, slug);
  if (!project) return {};

  const title = `${project.title} · ${dict.caseStudy.label}`;
  const description = project.description;
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/projects/${slug}`,
      languages: { en: `/en/projects/${slug}`, fr: `/fr/projects/${slug}`, "x-default": `/${defaultLocale}/projects/${slug}` },
    },
    openGraph: { type: "article", url: `/${locale}/projects/${slug}`, title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

function ProjectGalleryFallback() {
  return (
    <div className="min-h-svh pt-(--nav-height)" aria-busy="true">
      <div className="border-b border-line bg-raised/40">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <div className="mb-8 h-9 w-36 animate-pulse rounded-full bg-surface" />
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.9fr)] lg:gap-14">
            <div className="space-y-4">
              <div className="h-4 w-32 animate-pulse rounded bg-surface" />
              <div className="h-12 w-3/4 animate-pulse rounded bg-surface" />
              <div className="h-6 w-full animate-pulse rounded bg-surface" />
              <div className="flex gap-2 pt-2">
                <div className="h-7 w-20 animate-pulse rounded-full bg-surface" />
                <div className="h-7 w-24 animate-pulse rounded-full bg-surface" />
                <div className="h-7 w-16 animate-pulse rounded-full bg-surface" />
              </div>
            </div>
            <div className="aspect-[16/10] animate-pulse rounded-3xl border border-line bg-surface" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectGalleryPage(props: PageProps<"/[lang]/projects/[slug]">) {
  return (
    <Suspense fallback={<ProjectGalleryFallback />}>
      <ProjectGalleryContent params={props.params} />
    </Suspense>
  );
}

async function ProjectGalleryContent({ params }: { params: PageProps<"/[lang]/projects/[slug]">["params"] }) {
  const { slug } = await params;
  const { locale, dict, content } = await getI18n();
  const project = getProject(content, slug);
  if (!project) notFound();

  const study = getCaseStudy(content, slug);
  const sections = getRenderableCaseStudySections(study, project);
  const hasGallerySection = sections.some((section) => section.kind === "gallery");
  const hasContents = sections.length > 0;
  // The Technologies section already lists the stack with each tool's role.
  const hasStackSection = sections.some((section) => section.kind === "stack");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    url: `${siteConfig.url}/${locale}/projects/${slug}`,
    ...(project.year && { dateCreated: String(project.year) }),
    keywords: project.technologies.join(", "),
    author: { "@type": "Person", name: content.profile.name, url: siteConfig.url },
    ...(project.image && { image: `${siteConfig.url}${project.image}` }),
  };

  return (
    <article className="relative isolate">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      <header className="border-b border-fg pt-(--nav-height)">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <Link
            href={`/${locale}/#projects`}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm text-muted transition-colors hover:border-accent/50 hover:text-fg"
          >
            <ArrowLeft className="size-4" aria-hidden /> {dict.caseStudy.allProjects}
          </Link>

          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.9fr)] lg:gap-14">
            <div>
              <p className="label-mono text-accent">
                {dict.caseStudy.label}
                {project.year && ` · ${project.year}`}
              </p>
              <h1 className="mt-4 max-w-3xl text-6xl leading-[0.86] font-extrabold text-fg [font-stretch:62%] sm:text-7xl lg:text-8xl">
                {project.title}
              </h1>
              <p className="mt-5 max-w-2xl font-serif text-xl leading-relaxed text-muted">{study?.tagline ?? project.description}</p>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-subtle">
                <span>{project.categories.join(" · ")}</span>
                {project.context && <span>{project.context}</span>}
              </div>
              {!hasStackSection && (
                <div className="mt-7">
                  <TagList items={project.technologies} />
                </div>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-fg transition-colors hover:text-accent"
                >
                  {dict.projects.code} <ArrowUpRight className="size-4" aria-hidden />
                </a>
              )}
            </div>

            {project.image && (
              <div className="group relative aspect-[16/10] overflow-hidden border border-line bg-surface">
                <Image
                  quality={SCREENSHOT_QUALITY}
                  src={project.image}
                  alt={`${project.title} — ${dict.caseStudy.cover}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
            )}
          </div>
        </div>
      </header>

      <div
        className={cn(
          "mx-auto grid max-w-7xl gap-7 px-4 py-8 sm:px-6 sm:py-12 lg:gap-16 lg:px-8 lg:py-16",
          hasContents && "lg:grid-cols-[15rem_minmax(0,1fr)]",
        )}
      >
        {hasContents && (
          <aside className="block">
            <CaseStudyToc items={sections.map(({ id, title }) => ({ id, title }))} />
          </aside>
        )}

        <div className="min-w-0 space-y-16">
          {sections.map((section, index) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-28">
              <p className="mb-3 label-mono text-accent">{String(index + 1).padStart(2, "0")}</p>
              <h2 id={`${section.id}-title`} className="mb-7 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                {section.title}
              </h2>
              <CaseStudySectionBody section={section} project={project} dict={dict} />
            </section>
          ))}

          {!hasGallerySection && project.gallery && project.gallery.length > 0 && (
            <section id="screenshots" aria-labelledby="screenshots-title" className="scroll-mt-28">
              {hasContents && <p className="mb-3 label-mono text-accent">{String(sections.length + 1).padStart(2, "0")}</p>}
              <h2 id="screenshots-title" className="mb-7 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                {dict.caseStudy.screenshots}
              </h2>
              <InterfaceTour images={project.gallery} />
            </section>
          )}

          {hasContents && (
            <section className="rounded-3xl border border-line bg-raised/60 p-6 sm:p-8">
              <h2 className="text-2xl font-semibold tracking-tight text-fg">{dict.caseStudy.ctaTitle}</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{dict.caseStudy.ctaText}</p>
              <ButtonLink href={`/${locale}/#contact`} className="mt-6">
                {dict.caseStudy.ctaButton}
              </ButtonLink>
            </section>
          )}
        </div>
      </div>
    </article>
  );
}
