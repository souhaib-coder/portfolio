import type { EducationData } from "@/types";

/** Newest first. Text fields: a plain string or `{ en, fr }`. */
export const education: EducationData[] = [
  {
    id: "ensaj-engineering",
    kind: "degree",
    institution: "École Nationale des Sciences Appliquées d'El Jadida",
    shortName: "ENSAJ",
    program: {
      en: "Engineering Degree: Computer Science & Emerging Technologies (2ITE)",
      fr: "Cycle d'ingénieur : Informatique et Technologies Émergentes (2ITE)",
    },
    status: { en: "Third and final year, in progress — diploma expected July 2027", fr: "Troisième et dernière année, en cours — diplôme prévu en juillet 2027" },
    ongoing: true,
    start: "2024-09",
    end: "2027-07",
    location: { en: "El Jadida, Morocco", fr: "El Jadida, Maroc" },
    highlights: [
      {
        en: "Machine Learning, Deep Learning, Big Data, Distributed Systems & Containerization",
        fr: "Machine Learning, Deep Learning, Big Data, Systèmes distribués et conteneurisation",
      },
      { en: "Business Intelligence, Advanced Databases, Cloud Computing", fr: "Business Intelligence, Bases de données avancées, Cloud computing" },
    ],
    description: {
      en: "Engineering cycle in computer science and emerging technologies, with a personal focus on data and AI. Top 10% of the cohort.",
      fr: "Cycle ingénieur en informatique et technologies émergentes, avec une orientation personnelle vers la data et l'IA. Top 10% de la promotion.",
    },
  },
  {
    id: "ensaj-prepa",
    kind: "preparatory",
    institution: "École Nationale des Sciences Appliquées d'El Jadida",
    shortName: "ENSAJ",
    program: { en: "Integrated Preparatory Classes", fr: "Classes préparatoires intégrées" },
    status: { en: "Completed", fr: "Validées" },
    start: "2022-09",
    end: "2024-06",
    location: { en: "El Jadida, Morocco", fr: "El Jadida, Maroc" },
  },
  {
    id: "baccalaureate",
    kind: "secondary",
    institution: "École IHSANE 1",
    shortName: "IHSANE 1",
    program: { en: "Scientific Baccalaureate (Physics)", fr: "Baccalauréat en Sciences Physiques" },
    status: { en: "With honors (Mention Très Bien)", fr: "Mention Très Bien" },
    start: "2022",
    end: "2022",
    location: { en: "El Jadida, Morocco", fr: "El Jadida, Maroc" },
  },
];
