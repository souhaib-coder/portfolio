import type { Text } from "@/i18n/config";
import type { Language } from "@/types";

/**
 * Core identity. Edit here: every section, the SEO metadata and the
 * "Ask my AI" knowledge base read from this file.
 * Text fields: a plain string (same in both languages) or `{ en, fr }`.
 */
export const profile = {
  name: "Souhaib Sellab",
  firstName: "Souhaib",
  lastName: "Sellab",
  role: { en: "Data & AI Engineering Student", fr: "Élève ingénieur Data & IA" } as Text,
  headline: {
    en: "Data & AI engineering student at ENSA El Jadida · Internships at CGI and Danone",
    fr: "Élève ingénieur Data & IA à l'ENSA El Jadida · Stages chez CGI et Danone",
  } as Text,
  tagline: {
    en: "Data pipelines and AI agents, from source to production.",
    fr: "Pipelines de données et agents IA, de la source à la mise en production.",
  } as Text,
  summary:
    {
      en: "Final-year engineering student in Data & AI at ENSA El Jadida. I build data pipelines, machine learning models and LLM agents, and ship them as full-stack products.",
      fr: "Élève ingénieur en dernière année, Data & IA, à l'ENSA d'El Jadida. Je conçois des pipelines de données, des modèles de machine learning et des agents LLM, livrés sous forme de produits full-stack.",
    } as Text,
  availability: {
    available: true,
    label: {
      en: "Available for a 6-month PFE from January 2027",
      fr: "Disponible pour un PFE de 6 mois dès janvier 2027",
    } as Text,
  },
  /** Hero fact strip. Verified figures only (data/experience.ts, availability above). */
  facts: [
    { value: { en: "3 internships", fr: "3 stages" }, label: "CGI · Danone · UMNIA Bank" },
    { value: { en: "Jan 2027", fr: "Janv. 2027" }, label: { en: "Available for a 6-month PFE", fr: "Disponible pour un PFE de 6 mois" } },
  ] as { value: Text; label: Text }[],
  lookingFor: {
    en: "A 6-month PFE internship in Data Science, Data Engineering or BI — on-site El Jadida / Casablanca, or remote within Morocco.",
    fr: "Un stage PFE de 6 mois en Data Science, Data Engineering ou BI — sur site El Jadida / Casablanca, ou en remote au Maroc.",
  } as Text,
  location: { en: "El Jadida, Morocco", fr: "El Jadida, Maroc" } as Text,
  languages: [
    { name: { en: "Arabic", fr: "Arabe" }, level: { en: "Native", fr: "Langue maternelle" } },
    { name: { en: "French", fr: "Français" }, level: { en: "Fluent", fr: "Courant" } },
    { name: { en: "English", fr: "Anglais" }, level: { en: "Fluent", fr: "Courant" } },
  ] satisfies Language[],
  interests: [
    { en: "Generative AI & Agents", fr: "IA générative et agents" },
    "Data Engineering",
    "Machine Learning",
    { en: "Business Intelligence", fr: "Business intelligence" },
  ] as Text[],
  /**
   * Hero portrait under /public: a cut-out (transparent WebP, 714x893) so the page is its backdrop. `null` hides it.
   */
  photo: "/images/portrait-cutout.webp" as string | null,
  /**
   * CV under /public, one file per language: the button downloads the one of the
   * page's language. `null` hides the "Download CV" button.
   * shortcut: the only CV in the repo is the English one, so French visitors get it too; set `fr` once a French PDF is in /public/cv.
   */
  cvPath: { en: "/cv/CV_Souhaib_Sellab.pdf", fr: "/cv/CV_Souhaib_Sellab.pdf" } as Text | null,
};
