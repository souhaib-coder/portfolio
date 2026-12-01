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
                  en: "Pydantic validation, topological sort (Kahn), PySpark generation",
                  fr: "Validation Pydantic, tri topologique (Kahn), génération PySpark",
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
              { label: "Spark 3.5", detail: { en: "Structured Streaming, master / worker, auto checkpoints (at-least-once)", fr: "Structured Streaming, master / worker, checkpoints automatiques (at-least-once)" } },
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
        title: "Interface",
      },
    ],
  },
  study({
    slug: "cgi-agentic-rag",
    tagline: {
      en: "Multi-agent LangGraph RAG system for internal IT support with hybrid Elasticsearch retrieval and human-in-the-loop.",
      fr: "Système RAG multi-agents LangGraph pour le support IT interne avec recherche hybride Elasticsearch et human-in-the-loop.",
    },
    overview: {
      en: "Documents and tickets are indexed into Elasticsearch; a LangGraph agent graph retrieves the right context, answers or escalates, and the React chat shows the result.",
      fr: "Les documents et tickets sont indexés dans Elasticsearch ; un graphe d'agents LangGraph récupère le bon contexte, répond ou escalade, et le chat React affiche la réponse.",
    },
    layers: [
      layer("Interface", [
        node({ en: "React chat", fr: "Chat React" }, { en: "Real-time chat, interrupt / resume (Vite)", fr: "Chat temps réel, interrupt / resume (Vite)" }),
        node({ en: "Admin console", fr: "Console admin" }, { en: "Documents, trusted sources, users", fr: "Documents, sources de confiance, utilisateurs" }),
      ]),
      layer("API", [
        node("FastAPI", { en: "Async SQLAlchemy, JWT auth", fr: "SQLAlchemy async, authentification JWT" }),
        node("PostgreSQL", { en: "Users, documents, LangGraph state checkpoints", fr: "Utilisateurs, documents, checkpoints d'état LangGraph" }),
      ]),
      layer("Agents", [
        node("LangGraph", {
          en: "StateGraph: supervisor, clarifier, researcher, guide, escalator, concluder",
          fr: "StateGraph : supervisor, clarifier, researcher, guide, escalator, concluder",
        }),
        node("NVIDIA Nemotron", { en: "Reasoning & tool calling, traced with LangSmith", fr: "Raisonnement et tool calling, tracé avec LangSmith" }),
        node("Tavily", { en: "Web search", fr: "Recherche web" }),
        node("Jira Cloud", { en: "Pre-filled ticket when the agent escalates", fr: "Ticket pré-rempli quand l'agent escalade" }),
      ]),
      layer({ en: "Retrieval", fr: "Recherche" }, [
        node("Elasticsearch 8", { en: "BM25 + kNN (Sentence-Transformers) + RRF, parent/child indexes", fr: "BM25 + kNN (Sentence-Transformers) + RRF, index parent/enfant" }),
        node("CrossEncoder", { en: "Reranking of retrieved passages", fr: "Reranking des passages récupérés" }),
        node("Ingestion", { en: "PDFs + Jira CSV tickets, parent-child chunking", fr: "PDFs + tickets Jira CSV, chunking parent-enfant" }),
      ]),
    ],
    stack: [
      item("Frontend", "React, Vite"),
      item("Backend", { en: "Python, FastAPI, async SQLAlchemy, JWT", fr: "Python, FastAPI, SQLAlchemy async, JWT" }),
      item({ en: "AI / agents", fr: "IA / agents" }, "LangGraph, NVIDIA Nemotron, Tavily (web search), LangSmith"),
      item({ en: "Search", fr: "Recherche" }, "Elasticsearch (BM25, kNN, RRF), CrossEncoder"),
      item({ en: "Database", fr: "Base de données" }, "PostgreSQL"),
      item({ en: "Quality", fr: "Qualité" }, { en: "Playwright E2E tests (agent-to-agent), RAGAS benchmark", fr: "Tests E2E Playwright (agent-to-agent), benchmark RAGAS" }),
      item("Infrastructure", "Docker, LangGraph API"),
    ],
  }),
  study({
    slug: "alumni-career-trajectories",
    tagline: {
      en: "From LinkedIn profiles to a star-schema warehouse and 4 predictive models: a decision platform to follow ENSAJ graduates.",
      fr: "Des profils LinkedIn à un data warehouse en étoile et 4 modèles prédictifs : une plateforme décisionnelle pour suivre les lauréats de l'ENSAJ.",
    },
    overview: {
      en: "361 profiles are collected, normalised by an LLM and loaded by a Python ETL into a PostgreSQL star schema; FastAPI serves the KPIs and the models to a React dashboard.",
      fr: "361 profils sont collectés, normalisés par un LLM et chargés par un ETL Python dans un schéma en étoile PostgreSQL ; FastAPI sert les KPI et les modèles à un dashboard React.",
    },
    layers: [
      layer({ en: "Collection", fr: "Collecte" }, [
        node("Selenium / BeautifulSoup", { en: "LinkedIn profiles of 361 graduates", fr: "Profils LinkedIn de 361 lauréats" }),
        node("LinkedIn MCP server", { en: "Standardised extraction of raw JSON", fr: "Extraction standardisée en JSON brut" }),
      ]),
      layer({ en: "Normalisation & ETL", fr: "Normalisation et ETL" }, [
        node("NVIDIA Nemotron", { en: "Job titles and sectors normalised by LLM", fr: "Postes et secteurs normalisés par LLM" }),
        node({ en: "Python ETL", fr: "ETL Python" }, { en: "JSON / JSONL → PostgreSQL (SQLAlchemy)", fr: "JSON / JSONL → PostgreSQL (SQLAlchemy)" }),
      ]),
      layer("Data Warehouse", [
        node("PostgreSQL", {
          en: "Star schema: trajectory & insertion facts; alumni, programme, company, role, time, skill dimensions",
          fr: "Schéma en étoile : faits trajectoire et insertion ; dimensions alumni, filière, entreprise, poste, temps, compétence",
        }),
      ]),
      layer({ en: "Models", fr: "Modèles" }, [
        node("LightGBM", { en: "Insertion sector 96.1% · career trajectory 81.1%", fr: "Secteur d'insertion 96,1 % · trajectoire 81,1 %" }),
        node("XGBoost", { en: "Time to first job 98.3%", fr: "Délai d'insertion 98,3 %" }),
        node("KNN (cosine)", { en: "Similar profiles, Precision@5 94.1%", fr: "Profils similaires, Precision@5 94,1 %" }),
      ]),
      layer({ en: "Application", fr: "Application" }, [
        node("FastAPI", { en: "Async REST API, auth, joblib models loaded at startup (lifespan)", fr: "API REST async, auth, modèles joblib chargés au démarrage (lifespan)" }),
        node("React (TypeScript)", { en: "Trajectories, programmes, skills, insights", fr: "Trajectoires, filières, compétences, insights" }),
      ]),
    ],
    stack: [
      item({ en: "Collection", fr: "Collecte" }, "Python, Selenium, BeautifulSoup, LinkedIn MCP server"),
      item({ en: "Normalisation", fr: "Normalisation" }, "NVIDIA Nemotron (LLM)"),
      item({ en: "ETL & storage", fr: "ETL et stockage" }, { en: "Python, SQLAlchemy, PostgreSQL (star schema)", fr: "Python, SQLAlchemy, PostgreSQL (schéma en étoile)" }),
      item("Machine learning", { en: "LightGBM, XGBoost, Scikit-learn (KNN), stratified 5-fold CV", fr: "LightGBM, XGBoost, Scikit-learn (KNN), validation croisée stratifiée 5 plis" }),
      item("Backend", "FastAPI, joblib"),
      item("Frontend", "React, TypeScript"),
    ],
  }),
  study({
    slug: "demand-forecasting-ml",
    tagline: {
      en: "Rolling-origin demand forecasting pipeline comparing Random Forest, GRU, LSTM and historical baselines (public demo on synthetic data).",
      fr: "Pipeline de prévision de la demande en rolling-origin comparant Random Forest, GRU, LSTM et baselines historiques (démo publique sur données synthétiques).",
    },
    overview: {
      en: "Daily sales go through feature engineering, then every model is evaluated with the same rolling-origin backtest so the comparison is fair and leakage-free.",
      fr: "Les ventes quotidiennes passent par le feature engineering, puis chaque modèle est évalué avec le même backtest rolling-origin pour une comparaison juste et sans fuite de données.",
    },
    layers: [
      layer({ en: "Data", fr: "Données" }, [
        node({ en: "Sales data", fr: "Données de vente" }, { en: "Daily sales per product", fr: "Ventes quotidiennes par produit" }),
        node("ETL + features", "Pandas, NumPy"),
      ]),
      layer({ en: "Evaluation", fr: "Évaluation" }, [
        node({ en: "Rolling-origin backtest", fr: "Backtest rolling-origin" }, { en: "Successive train / test windows", fr: "Fenêtres train / test successives" }),
      ]),
      layer({ en: "Models", fr: "Modèles" }, [
        node("Random Forest", "Scikit-learn"),
        node("GRU / LSTM", "PyTorch"),
        node("Baselines", { en: "Previous week, historical mean", fr: "Semaine précédente, moyenne historique" }),
      ]),
      layer("Reporting", [
        node({ en: "Reports", fr: "Rapports" }, { en: "MAE, WAPE as CSV / JSON / SVG charts", fr: "MAE, WAPE en CSV / JSON / graphiques SVG" }),
      ]),
    ],
    stack: [
      item({ en: "Language", fr: "Langage" }, "Python"),
      item({ en: "Data", fr: "Données" }, "Pandas, NumPy"),
      item("Machine learning", "Scikit-learn (Random Forest)"),
      item("Deep learning", "PyTorch (GRU, LSTM)"),
      item("Visualisation", "Matplotlib, SVG"),
    ],
  }),
  study({
    slug: "hospital-activity-bi",
    tagline: {
      en: "End-to-end BI architecture to steer hospital activity: ETL, data warehouse, OLAP cubes and dashboards.",
      fr: "Architecture BI de bout en bout pour piloter l'activité hospitalière : ETL, data warehouse, cubes OLAP et tableaux de bord.",
    },
    overview: {
      en: "Operational data is extracted and consolidated by ETL jobs into a warehouse, exposed as ROLAP cubes and visualised in executive dashboards.",
      fr: "Les données opérationnelles sont extraites et consolidées par des jobs ETL dans un entrepôt, exposées en cubes ROLAP et visualisées dans des tableaux de bord décisionnels.",
    },
    layers: [
      layer("Sources", [
        node({ en: "Clinical data", fr: "Données cliniques" }, { en: "Admissions, consultations, pharmacy, lab tests", fr: "Admissions, consultations, pharmacie, examens de laboratoire" }),
      ]),
      layer("ETL", [
        node("Pentaho PDI", {
          en: "Cleaning (dates, missing values, duplicate patients), enrichment (age groups, length of stay, costs)",
          fr: "Nettoyage (dates, valeurs manquantes, doublons patients), enrichissement (tranches d'âge, durée de séjour, coûts)",
        }),
      ]),
      layer("Data Warehouse", [
        node("MySQL", { en: "Dimensional model", fr: "Modèle dimensionnel" }),
        node("Mondrian", { en: "ROLAP cube: time and geography hierarchies, drill-down / roll-up", fr: "Cube ROLAP : hiérarchies temps et géographie, drill-down / roll-up" }),
      ]),
      layer({ en: "Dashboards", fr: "Tableaux de bord" }, [
        node("Looker Studio", {
          en: "Readmissions (15.7%), length of stay, drug spending, emergency activity",
          fr: "Réadmissions (15,7 %), durée de séjour, dépenses en médicaments, activité des urgences",
        }),
      ]),
    ],
    stack: [
      item("ETL", "Pentaho Data Integration (PDI)"),
      item("Data Warehouse", "MySQL"),
      item("OLAP", "Pentaho Mondrian (ROLAP)"),
      item("Visualisation", "Google Looker Studio"),
    ],
  }),
  study({
    slug: "recommandation-system",
    tagline: {
      en: "Full-stack e-learning platform with personalized course recommendations, reviews, favorites and admin analytics.",
      fr: "Plateforme e-learning full-stack avec recommandations personnalisées de cours, avis, favoris et analytique administrateur.",
    },
    overview: {
      en: "A React app talks to a Flask REST API secured with JWT; the API stores courses and user activity and serves personalized recommendations.",
      fr: "Une application React communique avec une API REST Flask sécurisée par JWT ; l'API stocke les cours et l'activité des utilisateurs et sert des recommandations personnalisées.",
    },
    layers: [
      layer("Interface", [
        node({ en: "Learner app", fr: "Espace apprenant" }, { en: "Catalogue, course viewer, favorites, profile", fr: "Catalogue, lecteur de cours, favoris, profil" }),
        node({ en: "Admin app", fr: "Espace admin" }, { en: "KPIs, course and user management", fr: "KPI, gestion des cours et des utilisateurs" }),
      ]),
      layer("API", [
        node("Flask", { en: "REST API, JWT authentication, salted password hashing", fr: "API REST, authentification JWT, mots de passe hachés et salés" }),
        node({ en: "Recommendation engine", fr: "Moteur de recommandation" }, {
          en: "Content-based filtering on level, interests and history",
          fr: "Filtrage basé sur le contenu : niveau, centres d'intérêt, historique",
        }),
      ]),
      layer({ en: "Data", fr: "Données" }, [node("SQLAlchemy + SQLite", { en: "Courses, users, reviews, favorites", fr: "Cours, utilisateurs, avis, favoris" })]),
    ],
    stack: [
      item("Frontend", "React"),
      item("Backend", { en: "Python, Flask, REST API, SQLAlchemy", fr: "Python, Flask, API REST, SQLAlchemy" }),
      item({ en: "Security", fr: "Sécurité" }, "JWT"),
      item({ en: "Database", fr: "Base de données" }, "SQLite"),
    ],
  }),
  study({
    slug: "stagefinder",
    tagline: {
      en: "Web application to publish, search and apply to internship offers.",
      fr: "Application web pour publier, rechercher et postuler à des offres de stage.",
    },
    overview: {
      en: "A Laravel MVC application: server-rendered pages enhanced with JavaScript, controllers for offers and applications, and a MySQL database.",
      fr: "Une application Laravel MVC : pages rendues côté serveur enrichies en JavaScript, contrôleurs pour les offres et candidatures, et une base MySQL.",
    },
    layers: [
      layer("Interface", [
        node({ en: "Offer search", fr: "Recherche d'offres" }, { en: "Filters: field, city, type, pay", fr: "Filtres : domaine, ville, type, rémunération" }),
        node("HTML / CSS / JS", { en: "Interactive frontend", fr: "Frontend interactif" }),
      ]),
      layer("Backend", [node("Laravel", { en: "MVC: users, offers, applications", fr: "MVC : utilisateurs, offres, candidatures" })]),
      layer({ en: "Data", fr: "Données" }, [node("MySQL", { en: "Relational schema", fr: "Schéma relationnel" })]),
    ],
    stack: [
      item("Frontend", "HTML, CSS, JavaScript"),
      item("Backend", "PHP, Laravel"),
      item({ en: "Database", fr: "Base de données" }, "MySQL"),
    ],
  }),
  study({
    slug: "foodnow",
    tagline: {
      en: "Multi-role food-delivery app (customers, restaurants, drivers, admin) with real-time GPS tracking.",
      fr: "Application de livraison de repas multi-rôles (clients, restaurants, livreurs, admin) avec suivi GPS temps réel.",
    },
    overview: {
      en: "The Android app (MVVM) calls a Spring Boot REST API secured with JWT; the driver's position is pushed in real time over WebSockets and shown on Google Maps.",
      fr: "L'application Android (MVVM) appelle une API REST Spring Boot sécurisée par JWT ; la position du livreur est poussée en temps réel par WebSockets et affichée sur Google Maps.",
    },
    layers: [
      layer("Mobile", [
        node("Android (Kotlin)", { en: "MVVM with LiveData / StateFlow, customer, restaurant and driver roles", fr: "MVVM avec LiveData / StateFlow, rôles client, restaurant et livreur" }),
        node("Google Maps API", { en: "Delivery map and route", fr: "Carte et trajet de livraison" }),
      ]),
      layer("Backend", [
        node("Spring Boot", { en: "REST API, Spring Security + JWT, role management", fr: "API REST, Spring Security + JWT, gestion des rôles" }),
        node("WebSockets", { en: "Real-time order and GPS updates", fr: "Mises à jour temps réel des commandes et du GPS" }),
      ]),
      layer("Admin", [node({ en: "Admin portal", fr: "Portail admin" }, { en: "Partner validation, KPI dashboard", fr: "Validation des partenaires, dashboard KPI" })]),
    ],
    stack: [
      item("Mobile", "Kotlin, Android, MVVM"),
      item("Backend", "Spring Boot, Spring Security, JWT"),
      item({ en: "Real time", fr: "Temps réel" }, "WebSockets"),
      item({ en: "Maps", fr: "Cartographie" }, "Google Maps API"),
    ],
  }),
  study({
    slug: "fleet-management",
    tagline: {
      en: "Spring Boot & Thymeleaf fleet management platform with role-based access, maintenance alerts and payments.",
      fr: "Plateforme de gestion de flotte automobile Spring Boot & Thymeleaf avec rôles gérant/employé, alertes d'entretien et paiements.",
    },
    overview: {
      en: "A server-rendered Spring MVC application: Thymeleaf views, Spring Security for roles, services for reservations, maintenance and payments, and a MySQL database.",
      fr: "Une application Spring MVC rendue côté serveur : vues Thymeleaf, Spring Security pour les rôles, services pour réservations, entretiens et paiements, et une base MySQL.",
    },
    layers: [
      layer("Interface", [node("Thymeleaf", { en: "Manager and employee dashboards", fr: "Tableaux de bord gérant et employé" })]),
      layer("Backend", [
        node("Spring MVC", { en: "Vehicles, clients, reservations, maintenance, payments", fr: "Véhicules, clients, réservations, entretiens, paiements" }),
        node("Spring Security", { en: "Manager / employee roles", fr: "Rôles gérant / employé" }),
        node("Services", { en: "Deadline notifications, PDF reports", fr: "Notifications d'échéance, rapports PDF" }),
      ]),
      layer({ en: "Data", fr: "Données" }, [node("MySQL", { en: "Fleet relational model", fr: "Modèle relationnel de la flotte" })]),
    ],
    stack: [
      item("Frontend", "Thymeleaf"),
      item("Backend", "Spring Boot, Spring MVC"),
      item({ en: "Security", fr: "Sécurité" }, "Spring Security"),
      item({ en: "Database", fr: "Base de données" }, "MySQL"),
    ],
  }),
  study({
    slug: "driftledger",
    tagline: {
      en: "Federated learning with concept-drift detection and a blockchain audit trail: train together, detect drift, prove every round.",
      fr: "Federated learning avec détection de concept drift et traçabilité blockchain : entraîner ensemble, détecter les dérives, prouver chaque round.",
    },
    overview: {
      en: "Each client trains locally and monitors its data for drift; the server aggregates with FedAvg, weights or excludes divergent clients, and writes every round to the ledger.",
      fr: "Chaque client s'entraîne localement et surveille la dérive de ses données ; le serveur agrège avec FedAvg, pondère ou exclut les clients divergents, et inscrit chaque round sur le registre.",
    },
    layers: [
      layer({ en: "Clients", fr: "Clients" }, [
        node("PyTorch", { en: "Local training on private data (3 to 5 nodes)", fr: "Entraînement local sur données privées (3 à 5 nœuds)" }),
        node("ADWIN / Page-Hinkley", { en: "Real-time concept-drift detection", fr: "Détection de concept drift en temps réel" }),
      ]),
      layer({ en: "Aggregation", fr: "Agrégation" }, [
        node("Flower (FedAvg)", { en: "Federated averaging, drifting clients weighted or excluded", fr: "Moyenne fédérée, clients en dérive pondérés ou exclus" }),
      ]),
      layer({ en: "Traceability", fr: "Traçabilité" }, [
        node("Blockchain", { en: "Pseudonymous identities, model-weight hashes, timestamps", fr: "Identités pseudonymes, hash des poids, horodatage" }),
        node("IPFS", { en: "Model artifacts and metrics per round", fr: "Artefacts de modèles et métriques par round" }),
      ]),
      layer({ en: "Analysis", fr: "Analyse" }, [
        node("Streamlit", {
          en: "Standard FL vs. FL with drift vs. detection + exclusion: convergence, accuracy, F1, blockchain overhead",
          fr: "FL standard vs FL avec drift vs détection + exclusion : convergence, accuracy, F1, overhead blockchain",
        }),
      ]),
    ],
    stack: [
      item("Federated learning", "Flower, PyTorch"),
      item("Concept drift", "ADWIN, Page-Hinkley"),
      item({ en: "Traceability", fr: "Traçabilité" }, "Blockchain, IPFS"),
      item("Dashboard", "Streamlit"),
      item({ en: "Language", fr: "Langage" }, "Python"),
    ],
  }),
];

/* ── Helpers: every project uses the same Architecture → Technologies → Screenshots layout ── */

type ArchitectureSection = Extract<CaseStudyData["sections"][number], { kind: "architecture" }>;
type Layer = ArchitectureSection["layers"][number];
type LayerNode = Layer["nodes"][number];
type StackItem = Extract<CaseStudyData["sections"][number], { kind: "stack" }>["items"][number];

function node(label: LayerNode["label"], detail: LayerNode["detail"]): LayerNode {
  return { label, detail };
}

function layer(title: Layer["title"], nodes: LayerNode[]): Layer {
  return { title, nodes };
}

function item(name: StackItem["name"], role: StackItem["role"]): StackItem {
  return { name, role };
}

function study(input: {
  slug: string;
  tagline: CaseStudyData["tagline"];
  overview: ArchitectureSection["body"][number];
  layers: Layer[];
  stack: StackItem[];
}): CaseStudyData {
  return {
    slug: input.slug,
    tagline: input.tagline,
    sections: [
      { kind: "architecture", id: "architecture", title: "Architecture", body: [input.overview], layers: input.layers },
      { kind: "stack", id: "technologies", title: "Technologies", items: input.stack },
      { kind: "gallery", id: "gallery", title: "Interface" },
    ],
  };
}
