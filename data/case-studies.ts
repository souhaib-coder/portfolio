import type { CaseStudyData } from "@/types";

/**
 * Long-form case studies, one per project slug.
 * Sections render in order. Kinds: "text", "architecture", "features",
 * "stack", "indicators", "gallery" (screenshots come from the project's `gallery`).
 * A "text" section with an empty `body` is hidden in production and flagged in development.
 * Text fields: a plain string or `{ en, fr }`.
 */
export const caseStudies: CaseStudyData[] = [
  {
    slug: "stream-etl",
    tagline: {
      en: "Design a Kafka → Spark streaming pipeline on a canvas; StreamETL generates, deploys and runs the PySpark job.",
      fr: "Dessinez un pipeline de streaming Kafka → Spark sur un canvas ; StreamETL génère, déploie et exécute le job PySpark.",
    },
    sections: [
      {
        kind: "architecture",
        id: "architecture",
        title: "Architecture",
        body: [
          {
            en: "From the canvas to the cluster: the interface describes the pipeline, the backend validates it and generates the job, Spark runs it against Kafka and Parquet.",
            fr: "Du canvas au cluster : l'interface décrit le pipeline, le backend le valide et génère le job, Spark l'exécute sur Kafka et Parquet.",
          },
        ],
        layers: [
          {
            title: { en: "Design", fr: "Conception" },
            nodes: [
              { label: "React Flow", detail: { en: "Pipeline canvas (React 19, Vite)", fr: "Canvas du pipeline (React 19, Vite)" } },
              {
                label: { en: "Code preview", fr: "Aperçu du code" },
                detail: { en: "Generated PySpark, per node", fr: "PySpark généré, par nœud" },
              },
            ],
          },
          {
            title: { en: "Generation", fr: "Génération" },
            nodes: [
              {
                label: "FastAPI",
                detail: {
                  en: "Graph validation & PySpark generation (Pydantic)",
                  fr: "Validation du graphe et génération PySpark (Pydantic)",
                },
              },
              {
                label: "PostgreSQL",
                detail: { en: "Pipelines & versions (JSONB, SQLAlchemy)", fr: "Pipelines et versions (JSONB, SQLAlchemy)" },
              },
            ],
          },
          {
            title: { en: "Execution", fr: "Exécution" },
            nodes: [
              { label: "Spark 3.5", detail: { en: "Structured Streaming, master / worker", fr: "Structured Streaming, master / worker" } },
              {
                label: "Docker",
                detail: { en: "Containerized cluster (Docker SDK, Compose)", fr: "Cluster conteneurisé (SDK Docker, Compose)" },
              },
            ],
          },
          {
            title: { en: "Data", fr: "Données" },
            nodes: [
              {
                label: "Kafka",
                detail: { en: "Sources & sinks (Zookeeper, Kafka UI)", fr: "Sources et destinations (Zookeeper, Kafka UI)" },
              },
              { label: "Parquet", detail: { en: "File sink", fr: "Destination fichiers" } },
            ],
          },
        ],
      },
      {
        kind: "text",
        id: "challenge",
        title: { en: "Main technical challenge", fr: "Défi technique principal" },
        body: [
          {
            en: "The hardest part was turning a free-form graph, drawn by the user, into a valid Spark Streaming job. Spark rejects some combinations: for example, an aggregation without a watermark cannot be written in append mode to a file.",
            fr: "Le plus difficile a été de traduire un graphe libre, dessiné par l'utilisateur, en un job Spark Streaming valide. Spark refuse certaines combinaisons : par exemple, une agrégation sans watermark ne peut pas être écrite en mode append vers un fichier.",
          },
          {
            en: 'I designed a compatibility matrix that automatically picks the right write strategy (native mode or foreachBatch). The generator also propagates the "aggregated / watermarked" information along the graph, joins included. Result: users get a clear error at design time rather than a crash at runtime.',
            fr: "J'ai conçu une matrice de compatibilité qui choisit automatiquement la bonne stratégie d'écriture (mode natif ou foreachBatch). Le générateur fait aussi suivre l'information « agrégé / watermarké » le long du graphe, jointures comprises. Résultat : l'utilisateur reçoit une erreur claire au moment de la conception plutôt qu'un crash à l'exécution.",
          },
        ],
      },
      {
        kind: "stack",
        id: "technologies",
        title: "Technologies",
        items: [
          {
            name: "Frontend",
            role: {
              en: "React 19, Vite, React Flow (@xyflow/react), Lucide Icons, CSS (themes)",
              fr: "React 19, Vite, React Flow (@xyflow/react), Lucide Icons, CSS (thèmes)",
            },
          },
          {
            name: "Backend",
            role: {
              en: "Python, FastAPI, Pydantic, SQLAlchemy, kafka-python, Docker SDK",
              fr: "Python, FastAPI, Pydantic, SQLAlchemy, kafka-python, SDK Docker",
            },
          },
          {
            name: { en: "Processing", fr: "Traitement" },
            role: {
              en: "Apache Spark 3.5 (PySpark, Structured Streaming), master/worker cluster",
              fr: "Apache Spark 3.5 (PySpark, Structured Streaming), cluster master/worker",
            },
          },
          { name: { en: "Messaging", fr: "Messagerie" }, role: "Apache Kafka, Zookeeper, Kafka UI" },
          { name: { en: "Database", fr: "Base de données" }, role: "PostgreSQL 15 (JSONB)" },
          { name: "Infrastructure", role: "Docker, Docker Compose" },
          { name: "Formats", role: "JSON, Parquet" },
        ],
      },
      {
        kind: "gallery",
        id: "gallery",
        title: { en: "Screenshots", fr: "Captures d'écran" },
      },
    ],
  },
  {
    slug: "foodnow",
    tagline: {
      en: "Multi-role food-delivery app (customers, restaurants, drivers, admin) with real-time GPS tracking.",
      fr: "Application de livraison de repas multi-rôles (clients, restaurants, livreurs, admin) avec suivi GPS temps réel.",
    },
    sections: [],
  },
  {
    slug: "cgi-agentic-rag",
    tagline: {
      en: "Multi-agent LangGraph RAG system for internal IT support with hybrid Elasticsearch retrieval and human-in-the-loop.",
      fr: "Système RAG multi-agents LangGraph pour le support IT interne avec recherche hybride Elasticsearch et human-in-the-loop.",
    },
    sections: [],
  },
  {
    slug: "demand-forecasting-ml",
    tagline: {
      en: "Rolling-origin demand forecasting pipeline comparing Random Forest, GRU, LSTM and historical baselines on synthetic sales data.",
      fr: "Pipeline de prévision de la demande en rolling-origin comparant Random Forest, GRU, LSTM et baselines historiques sur données synthétiques.",
    },
    sections: [],
  },
  {
    slug: "recommandation-system",
    tagline: {
      en: "Full-stack e-learning platform with personalized course recommendations, reviews, favorites and admin analytics.",
      fr: "Plateforme e-learning full-stack avec recommandations personnalisées de cours, avis, favoris et analytique administrateur.",
    },
    sections: [],
  },
  {
    slug: "fleet-management",
    tagline: {
      en: "Spring Boot & Thymeleaf automobile fleet management platform with role-based access, maintenance alerts and payments.",
      fr: "Plateforme de gestion de flotte automobile Spring Boot & Thymeleaf avec rôles gérant/employé, alertes d'entretien et paiements.",
    },
    sections: [],
  },
];
