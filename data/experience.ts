import type { ExperienceData } from "@/types";

/** Newest first. Text fields: a plain string or `{ en, fr }`. */
export const experiences: ExperienceData[] = [
  {
    id: "cgi-ai-intern",
    company: "CGI",
    role: { en: "AI Software Engineering Intern", fr: "Stagiaire en ingénierie logicielle IA" },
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
    technologies: ["Python", "LangGraph", "FastAPI", "PostgreSQL", "React", "Elasticsearch", "Docker", "NVIDIA Nemotron"],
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
        en: "Delivered it end to end: FastAPI backend, React chat with human-in-the-loop validation, Docker deployment and LangSmith monitoring.",
        fr: "Livraison de bout en bout : backend FastAPI, chat React avec validation humaine (human-in-the-loop), déploiement Docker et monitoring LangSmith.",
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
        en: "Automated the sales-reporting chain in Python (extraction, cleaning, transformation), replacing manual steps.",
        fr: "Automatisation de la chaîne de reporting des ventes en Python (extraction, nettoyage, transformation), en remplacement d'étapes manuelles.",
      },
      {
        en: "Compared 5 forecasting models (Random Forest, LSTM, GRU, baselines) with rolling-origin backtesting to select the most reliable one.",
        fr: "Comparaison de 5 modèles de prévision (Random Forest, LSTM, GRU, baselines) par backtest rolling-origin pour retenir le plus fiable.",
      },
      {
        en: "Presented trends and forecast accuracy to the demand-planning team.",
        fr: "Restitution des tendances et de la précision des prévisions à l'équipe de planification de la demande.",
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
