import type { ExperienceData } from "@/types";

/** Newest first. Text fields: a plain string or `{ en, fr }`. */
export const experiences: ExperienceData[] = [
  {
    id: "cgi-ai-intern",
    company: "CGI",
    role: { en: "Artificial Intelligence Intern", fr: "Stagiaire en intelligence artificielle" },
    type: "internship",
    title: {
      en: "Production-grade RAG agent for internal IT support",
      fr: "Agent RAG de niveau production pour le support IT interne",
    },
    start: "2026-07",
    end: "2026-08",
    location: { en: "Casablanca, Morocco", fr: "Casablanca, Maroc" },
    context: {
      en: "Internship at CGI: designed and shipped a multi-agent RAG system used to answer internal IT support requests.",
      fr: "Stage chez CGI : conception et livraison d'un système RAG multi-agents utilisé pour répondre aux demandes de support IT internes.",
    },
    problem:
      {
        en: "Internal support requests live scattered across PDFs and Jira tickets. Answering them consistently required an agent able to retrieve the right context and escalate when unsure.",
        fr: "Les demandes de support interne sont dispersées dans des PDF et des tickets Jira. Y répondre de façon cohérente demandait un agent capable de récupérer le bon contexte et d'escalader en cas de doute.",
      } as const,
    technologies: ["Python", "LangGraph", "NVIDIA Nemotron", "Elasticsearch", "Tavily", "FastAPI", "PostgreSQL", "React", "Docker", "LangSmith", "Playwright"],
    responsibilities: [
      {
        en: "Designed and shipped a multi-agent RAG assistant (LangGraph, 6 agents) that answers internal IT support requests and escalates to a human when unsure.",
        fr: "Conception et livraison d'un assistant RAG multi-agents (LangGraph, 6 agents) qui répond aux demandes de support IT interne et escalade vers un humain en cas de doute.",
      },
      {
        en: "Built hybrid search (Elasticsearch BM25 + kNN, reranking) over the PDF documentation and Jira ticket history.",
        fr: "Mise en place d'une recherche hybride (Elasticsearch BM25 + kNN, reranking) sur la documentation PDF et l'historique des tickets Jira.",
      },
      {
        en: "Delivered it end to end: FastAPI backend, React chat with human-in-the-loop validation, Docker deployment, LangSmith tracing and Playwright end-to-end tests (agent-to-agent).",
        fr: "Livraison de bout en bout : backend FastAPI, chat React avec validation humaine (human-in-the-loop), déploiement Docker, tracing LangSmith et tests end-to-end Playwright (agent-to-agent).",
      },
    ],
    projectSlug: "cgi-agentic-rag",
    results: [],
  },
  {
    id: "danone-data-science",
    company: "Danone",
    role: { en: "Data Science / Machine Learning Intern", fr: "Stagiaire en science des données / ML" },
    type: "internship",
    title: {
      en: "Sales data pipeline and demand forecasting models",
      fr: "Pipeline de données de vente et modèles de prévision de la demande",
    },
    start: "2025-07",
    end: "2025-08",
    location: { en: "Casablanca, Morocco (Hybrid)", fr: "Casablanca, Maroc (hybride)" },
    context: {
      en: "Internship at Danone: automated the sales-data reporting chain and evaluated forecasting models for demand planning.",
      fr: "Stage chez Danone : automatisation de la chaîne de reporting des données de vente et évaluation de modèles de prévision pour la planification de la demande.",
    },
    problem:
      {
        en: "Sales reporting was manual and slow, and demand planning needed a reliable, data-backed forecast instead of gut feeling.",
        fr: "Le reporting des ventes était manuel et lent, et la planification de la demande nécessitait une prévision fiable fondée sur la donnée plutôt que sur l'intuition.",
      } as const,
    technologies: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Seaborn"],
    responsibilities: [
      {
        en: "Built a Python data pipeline automating the extraction, cleaning and transformation of 500 MB of multi-source sales data for faster, more reliable annual reporting.",
        fr: "Mise en place d'un pipeline de données Python automatisant l'extraction, le nettoyage et la transformation de 500 Mo de données de vente multi-sources, pour un reporting annuel plus rapide et fiable.",
      },
      {
        en: "Built and benchmarked 13 machine learning models with Scikit-learn to select the best sales-forecasting model.",
        fr: "Construction et comparaison de 13 modèles de machine learning avec Scikit-learn pour retenir le meilleur modèle de prévision des ventes.",
      },
      {
        en: "Analysed historical and seasonal trends and reported forecast accuracy to support demand planning (Matplotlib, Seaborn).",
        fr: "Analyse des tendances historiques et saisonnières et restitution de la précision des prévisions pour la planification de la demande (Matplotlib, Seaborn).",
      },
    ],
    projectSlug: "demand-forecasting-ml",
    results: [],
  },
  {
    id: "umnia-banking",
    company: "UMNIA Bank",
    role: { en: "Banking Operations Intern", fr: "Stagiaire en opérations bancaires" },
    type: "internship",
    title: {
      en: "Client relations and financial-data analysis",
      fr: "Relations clients et analyse de données financières",
    },
    start: "2024-07",
    end: "2024-08",
    location: { en: "El Jadida, Morocco", fr: "El Jadida, Maroc" },
    context: {
      en: "Internship at UMNIA Bank: client relations, product expertise and financial reporting.",
      fr: "Stage à la UMNIA Bank : relations clients, expertise produits et reporting financier.",
    },
    problem:
      {
        en: "Branch teams needed faster, cleaner reporting on client activity and product performance to support decisions.",
        fr: "Les équipes d'agence avaient besoin d'un reporting plus rapide et plus propre sur l'activité clients et la performance des produits pour éclairer les décisions.",
      } as const,
    technologies: ["Excel", "Financial Analysis"],
    responsibilities: [
      {
        en: "Client relations (50+ clients), hands-on work with 5+ banking products and Excel financial reporting.",
        fr: "Relation client (50+ clients), pratique de 5+ produits bancaires et reporting financier sous Excel.",
      },
    ],
    results: [],
  },
];
