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
    en: "Building intelligent systems — from raw data to production.",
    fr: "Je construis des systèmes intelligents — de la donnée brute à la production.",
  } as Text,
  summary:
    {
      en: "Fifth-year computer engineering student (Data & AI) at ENSA El Jadida, passionate about data and AI: ETL pipelines, machine learning, LLM/RAG agents and full-stack products that ship data-driven features to production.",
      fr: "Élève ingénieur en informatique en cinquième année (Data & IA) à l'ENSA d'El Jadida, passionné par la data et l'IA : pipelines ETL, machine learning, agents LLM/RAG et produits full-stack qui mettent des fonctionnalités data en production.",
    } as Text,
  availability: {
    available: true,
    label: {
      en: "Available for a 6-month PFE from January 2027",
      fr: "Disponible pour un PFE de 6 mois dès janvier 2027",
    } as Text,
  },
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
    { en: "Artificial Intelligence", fr: "Intelligence artificielle" },
    "Data Engineering",
    "Machine Learning",
    { en: "Generative AI & Agents", fr: "IA générative et agents" },
    { en: "Big Data", fr: "Big Data" },
    { en: "Business Intelligence", fr: "Business intelligence" },
    { en: "Backend Development", fr: "Développement backend" },
    { en: "Cloud / DevOps", fr: "Cloud / DevOps" },
  ] as Text[],
  /** Portrait under /public. `null` hides it. */
  photo: "/images/CGI_image.jpeg" as string | null,
  /**
   * Path to the CV under /public, e.g. "/cv/souhaib-sellab-cv.pdf".
   * `null` hides the "Download CV" button until the file is added.
   */
  cvPath: "/cv/CV_Souhaib_Sellab.pdf" as string | null,
};

export type ProfileData = typeof profile;
