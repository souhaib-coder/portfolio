import type { ProjectCategory, ProjectData } from "@/types";
import type { Localized } from "@/i18n/config";

/** Screenshot under /public/projects/live/stream-etl (3200×1800 PNG, captured at 2x from the running stack). */
function streamLiveShot(file: string, alt: Localized, tour?: { title: Localized | string; notes?: Array<{ x: number; y: number; text: Localized }> }) {
  return { src: `/projects/live/stream-etl/${file}`, alt, width: 3200, height: 1800, ...tour };
}

/** Screenshot under /public/projects/live/demand-forecasting-ml (1600×900 PNG). */
function dfShot(file: string, alt: Localized) {
  return { src: `/projects/live/demand-forecasting-ml/${file}`, alt, width: 1600, height: 900 };
}

/** Full-page screenshot under /public/projects/live/recommandation-system (3200 px wide, captured at 2x with the demo data). */
function rsShot(file: string, alt: Localized, height: number, tour?: { title: Localized | string; notes?: Array<{ x: number; y: number; text: Localized }> }) {
  return { src: `/projects/live/recommandation-system/${file}`, alt, width: 3200, height, ...tour };
}

/** Screenshot under /public/projects/live/fleet-management (3200×1800 PNG, captured at 2x with the demo data). */
function fleetShot(file: string, alt: Localized, tour?: { title: Localized | string; notes?: Array<{ x: number; y: number; text: Localized }> }) {
  return { src: `/projects/live/fleet-management/${file}`, alt, width: 3200, height: 1800, ...tour };
}

/** Screenshot under /public/projects/live/cgi-agentic-rag (3200×1800 PNG, captured at 2x with the demo data). */
function cgiShot(
  file: string,
  alt: Localized,
  tour?: { title: Localized | string; notes: Array<{ x: number; y: number; text: Localized }> },
) {
  return { src: `/projects/live/cgi-agentic-rag/${file}`, alt, width: 3200, height: 1800, ...tour };
}

/**
 * Add projects here. Leave `github` / `demo` as `null` when there is no
 * public link: the buttons are hidden automatically.
 * Text fields: a plain string or `{ en, fr }`.
 */
export const projects: ProjectData[] = [
  {
    title: "StreamETL",
    slug: "stream-etl",
    description: {
      en: "Kafka → Spark pipelines by drag and drop, compiled to PySpark (×11 faster).",
      fr: "Pipelines Kafka → Spark en glisser-déposer, PySpark généré ×11 plus vite.",
    },
    context: { en: "Visual designer for real-time data pipelines", fr: "Concepteur visuel de pipelines de données en temps réel" },
    categories: ["Data", "Big Data", "Backend", "Frontend"],
    technologies: [
      "Kafka",
      "Spark",
      "PySpark",
      "Spark Structured Streaming",
      "FastAPI",
      "Python",
      "Pydantic",
      "SQLAlchemy",
      "PostgreSQL",
      "React",
      "React Flow",
      "Vite",
      "Docker",
      "Docker Compose",
      "Zookeeper",
      "Parquet",
    ],
    image: "/projects/live/stream-etl/01_editor.png",
    github: null,
    demo: null,
    featured: false,
    year: 2026,
    highlights: [
      { en: "Drag-and-drop pipeline editor", fr: "Éditeur de pipelines drag-and-drop" },
      { en: "PySpark code generation", fr: "Génération de code PySpark" },
      { en: "One-click deploy on Spark", fr: "Déploiement en un clic sur Spark" },
      { en: "Windows, watermarks & joins", fr: "Fenêtres, watermarks et jointures" },
      { en: "×11 faster (35 min → 3 min)", fr: "×11 plus rapide (35 min → 3 min)" },
    ],
    gallery: [
      streamLiveShot(
        "01_editor.png",
        { en: "Pipeline editor: two Kafka sources, ParseJSON transforms, a join and a Kafka sink", fr: "Éditeur de pipeline : deux sources Kafka, transformations ParseJSON, une jointure et un sink Kafka" },
        {
          title: { en: "Editor", fr: "Éditeur" },
          notes: [
          { x: 9, y: 37, text: { en: "Palette: Kafka topics, Spark transforms and file destinations.", fr: "Palette : topics Kafka, transformations Spark et destinations fichier." } },
          { x: 45, y: 40, text: { en: "The pipeline is a graph: sources, transforms and sinks wired by drag and drop.", fr: "Le pipeline est un graphe : sources, transformations et sinks reliés par glisser-déposer." } },
          { x: 9, y: 86, text: { en: "Generate writes the PySpark job; Execute deploys it on the Spark cluster.", fr: "Generate écrit le job PySpark ; Execute le déploie sur le cluster Spark." } },
          ],
        },
      ),
      streamLiveShot(
        "02_kafka_node_config.png",
        { en: "Kafka source configuration with a live preview of the topic's messages", fr: "Configuration d'une source Kafka avec un aperçu en direct des messages du topic" },
        {
          title: { en: "Kafka source", fr: "Source Kafka" },
          notes: [
          { x: 86, y: 40, text: { en: "Source settings: stream or batch read, starting offset, consumer group.", fr: "Réglages de la source : lecture stream ou batch, offset de départ, groupe de consommateurs." } },
          { x: 86, y: 53, text: { en: "Serialization format: JSON, Avro, Protobuf or String.", fr: "Format de sérialisation : JSON, Avro, Protobuf ou String." } },
          { x: 86, y: 79, text: { en: "Live preview of the messages arriving on the topic.", fr: "Aperçu en direct des messages qui arrivent sur le topic." } },
          ],
        },
      ),
      streamLiveShot(
        "03_transform_config.png",
        { en: "Join configuration: join type, keys, broadcast hint and watermarks", fr: "Configuration d'une jointure : type, clés, broadcast et watermarks" },
        {
          title: { en: "Join", fr: "Jointure" },
          notes: [
          { x: 86, y: 36, text: { en: "Join type and keys between the two streams.", fr: "Type de jointure et clés entre les deux flux." } },
          { x: 86, y: 62, text: { en: "Broadcast hint for small tables; watermarks for stream-stream joins.", fr: "Broadcast pour les petites tables ; watermarks pour les jointures stream-stream." } },
          { x: 86, y: 90, text: { en: "Preview of the PySpark line this node will generate.", fr: "Aperçu de la ligne PySpark que ce nœud va générer." } },
          ],
        },
      ),
      streamLiveShot(
        "06_generated_code.png",
        { en: "Generated PySpark Structured Streaming job", fr: "Job PySpark Structured Streaming généré" },
        {
          title: { en: "Generated code", fr: "Code généré" },
          notes: [
          { x: 78, y: 25, text: { en: "Each node becomes a step of the PySpark Structured Streaming job, in topological order.", fr: "Chaque nœud devient une étape du job PySpark Structured Streaming, dans l'ordre topologique." } },
          ],
        },
      ),
      streamLiveShot(
        "05_history.png",
        { en: "Pipeline version history stored in PostgreSQL", fr: "Historique des versions du pipeline stocké dans PostgreSQL" },
        {
          title: { en: "History", fr: "Historique" },
          notes: [
          { x: 85, y: 14, text: { en: "Every saved pipeline is a version in PostgreSQL, reloadable on the canvas.", fr: "Chaque pipeline enregistré est une version dans PostgreSQL, rechargeable sur le canevas." } },
          ],
        },
      ),
      streamLiveShot(
        "09_spark_master_ui.png",
        { en: "Spark Master UI: the generated job running on the cluster", fr: "Interface Spark Master : le job généré en cours d'exécution sur le cluster" },
        {
          title: { en: "Spark cluster", fr: "Cluster Spark" },
          notes: [
          { x: 30, y: 37, text: { en: "A Spark worker of the Docker cluster.", fr: "Un worker Spark du cluster Docker." } },
          { x: 26, y: 51, text: { en: "StreamETL_App: the generated job, running.", fr: "StreamETL_App : le job généré, en cours d'exécution." } },
          ],
        },
      ),
    ],
    hasCaseStudy: true,
  },
  {
    title: {
      en: "Predictive Analysis of Alumni Career Trajectories",
      fr: "Analyse prédictive des trajectoires professionnelles des alumni",
    },
    slug: "alumni-career-trajectories",
    description: {
      en: "361 LinkedIn profiles, an LLM-cleaned warehouse and 4 predictive models.",
      fr: "361 profils LinkedIn, entrepôt nettoyé par LLM et 4 modèles prédictifs.",
    },
    context: { en: "Year-end project (PFA) · ENSAJ", fr: "Projet de fin d'année (PFA) · ENSAJ" },
    categories: ["AI", "Data", "Backend", "Frontend"],
    technologies: [
      "Python",
      "Selenium",
      "BeautifulSoup",
      "MCP",
      "NVIDIA Nemotron",
      "PostgreSQL",
      "SQLAlchemy",
      "LightGBM",
      "XGBoost",
      "Scikit-learn",
      "FastAPI",
      "React",
      "TypeScript",
    ],
    image: "/projects/ALUMNIeNSAJ/01_vue_globale.webp",
    github: null,
    demo: null,
    featured: false,
    year: 2026,
    highlights: [
      { en: "Insertion sector: 96.1% accuracy (LightGBM)", fr: "Secteur d'insertion : 96,1 % d'accuracy (LightGBM)" },
      { en: "Time to first job: 98.3% accuracy (XGBoost)", fr: "Délai d'insertion : 98,3 % d'accuracy (XGBoost)" },
      {
        en: "Career trajectory: 81.1% · similar profiles: Precision@5 94.1%",
        fr: "Trajectoire : 81,1 % · profils similaires : Precision@5 94,1 %",
      },
      { en: "LLM normalisation + star-schema data warehouse", fr: "Normalisation par LLM + data warehouse en étoile" },
    ],
    gallery: [
      {
        src: "/projects/ALUMNIeNSAJ/01_vue_globale.webp",
        alt: {
          en: "Global overview: alumni, insertion rate, partner companies and distribution by program and sector",
          fr: "Vue globale : alumni, taux d'insertion, entreprises partenaires et répartition par filière et secteur",
        },
        width: 1893,
        height: 819,
      },
      {
        src: "/projects/ALUMNIeNSAJ/02_distribution.webp",
        alt: {
          en: "Geographic distribution and top hiring companies of the alumni",
          fr: "Distribution géographique et principales entreprises d'embauche des alumni",
        },
        width: 1893,
        height: 817,
      },
      {
        src: "/projects/ALUMNIeNSAJ/03_trajectoires_carriere.webp",
        alt: {
          en: "Career trajectories: employability, time to first job and first-job sectors",
          fr: "Trajectoires de carrière : employabilité, temps avant premier emploi et secteurs du premier emploi",
        },
        width: 1892,
        height: 818,
      },
      {
        src: "/projects/ALUMNIeNSAJ/04_analyse_par_filiere.webp",
        alt: {
          en: "Analysis by program: dominant sector, trend and leading skills",
          fr: "Analyse par filière : secteur dominant, tendance et compétences dominantes",
        },
        width: 1894,
        height: 819,
      },
      {
        src: "/projects/ALUMNIeNSAJ/05_projection_ml.webp",
        alt: {
          en: "ML prediction: historical evolution and projection of sector trends",
          fr: "Prédiction ML : évolution historique et projection des tendances sectorielles",
        },
        width: 1893,
        height: 818,
      },
      {
        src: "/projects/ALUMNIeNSAJ/06_insights_strategiques.webp",
        alt: {
          en: "Strategic insights: data-driven recommendations for the school",
          fr: "Insights stratégiques : recommandations fondées sur les données pour l'école",
        },
        width: 1895,
        height: 818,
      },
    ],
    hasCaseStudy: true,
  },
  {
    title: { en: "Demand Forecasting ML", fr: "Prévision de la demande ML" },
    slug: "demand-forecasting-ml",
    description: {
      en: "5 forecasting models (RF, GRU, LSTM, baselines) under rolling backtests.",
      fr: "5 modèles (RF, GRU, LSTM, baselines) comparés en backtest glissant.",
    },
    context: { en: "Internship · Danone Casablanca", fr: "Stage · Danone Casablanca" },
    categories: ["AI", "Data"],
    technologies: ["Python", "PyTorch", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
    image: "/projects/live/demand-forecasting-ml/01_model_comparison.png",
    github: null,
    demo: null,
    featured: false,
    year: 2025,
    highlights: [
      { en: "5 models: RF, GRU, LSTM, week-lag, hist. mean", fr: "5 modèles : RF, GRU, LSTM, semaine précédente, moyenne hist." },
      { en: "Best model selected by backtest (Random Forest)", fr: "Meilleur modèle retenu par backtest (Random Forest)" },
      { en: "Rolling-origin backtest (leakage-proof)", fr: "Backtest rolling-origin (sans fuite de données)" },
      { en: "Automated CSV / JSON / SVG reports", fr: "Rapports CSV / JSON / SVG automatisés" },
      {
        en: "Public demo on synthetic data (Danone data is confidential)",
        fr: "Démo publique sur données synthétiques (données Danone confidentielles)",
      },
    ],
    gallery: [
      dfShot("01_model_comparison.png", {
        en: "Model comparison: 5-model MAE bar chart on synthetic demo data (Random Forest wins with MAE 14.7)",
        fr: "Comparaison des modèles : graphique MAE de 5 modèles sur données synthétiques (Random Forest gagne, MAE 14,7)",
      }),
      dfShot("02_per_product_mae.png", {
        en: "Per-product MAE: top-2 models compared across 8 synthetic products (DEMO-01 to DEMO-08)",
        fr: "MAE par produit : 2 meilleurs modèles comparés sur 8 produits synthétiques (DEMO-01 à DEMO-08)",
      }),
      dfShot("03_demand_forecast_timeseries.png", {
        en: "Demand time-series: actual vs. Random Forest forecast vs. week-lag baseline (210-day synthetic panel)",
        fr: "Série temporelle de la demande : réel vs. prévision Random Forest vs. baseline semaine précédente (panel synthétique 210 jours)",
      }),
      dfShot("04_wape_comparison.png", {
        en: "Weighted Absolute Percentage Error (WAPE) by model on synthetic demo data",
        fr: "Erreur absolue pondérée (WAPE) par modèle sur données synthétiques",
      }),
      dfShot("05_pipeline_architecture.png", {
        en: "Pipeline architecture: data → ETL → rolling backtest → 5 models → reports",
        fr: "Architecture du pipeline : données → ETL → backtest rolling → 5 modèles → rapports",
      }),
    ],
    hasCaseStudy: true,
  },
  {
    title: { en: "CGI Agentic RAG — IT Support Agent", fr: "CGI Agentic RAG — Agent de support IT" },
    slug: "cgi-agentic-rag",
    description: {
      en: "Multi-agent RAG for CGI's IT support: 6 supervised LangGraph agents, hybrid Elasticsearch search (BM25 + kNN, reranked), human-in-the-loop and Jira escalation.",
      fr: "RAG multi-agents pour le support IT de CGI : 6 agents LangGraph supervisés, recherche hybride Elasticsearch (BM25 + kNN, reranking), human-in-the-loop et escalade Jira.",
    },
    context: { en: "Internship · CGI Casablanca", fr: "Stage · CGI Casablanca" },
    result: {
      en: "Delivered end to end during the internship: FastAPI backend, React chat, Docker deployment, LangSmith tracing and Playwright end-to-end tests.",
      fr: "Livré de bout en bout pendant le stage : backend FastAPI, chat React, déploiement Docker, tracing LangSmith et tests end-to-end Playwright.",
    },
    categories: ["AI", "Backend", "Frontend"],
    technologies: [
      "Python",
      "LangGraph",
      "NVIDIA Nemotron",
      "Elasticsearch",
      "Tavily",
      "FastAPI",
      "PostgreSQL",
      "React",
      "Docker",
      "LangSmith",
      "Playwright",
    ],
    image: "/projects/live/cgi-agentic-rag/03_chat_active.png",
    github: null,
    demo: null,
    featured: true,
    year: 2026,
    highlights: [
      {
        en: "LangGraph multi-agent: supervisor, clarifier, researcher, guide, escalator, concluder",
        fr: "Multi-agent LangGraph : supervisor, clarifier, researcher, guide, escalator, concluder",
      },
      {
        en: "Hybrid Elasticsearch (BM25 + kNN + RRF) + CrossEncoder reranker",
        fr: "Elasticsearch hybride (BM25 + kNN + RRF) + reranker CrossEncoder",
      },
      { en: "Human-in-the-loop interrupt/resume", fr: "Interrupt/resume human-in-the-loop" },
      { en: "PDF + Jira CSV automated ingestion", fr: "Ingestion automatisée PDF + tickets Jira CSV" },
      { en: "Automatic Jira Cloud escalation", fr: "Escalade automatique vers Jira Cloud" },
      { en: "LangSmith tracing, Playwright E2E tests, Docker", fr: "Tracing LangSmith, tests E2E Playwright, Docker" },
    ],
    gallery: [
      // Callouts describe only what each screenshot shows.
      cgiShot(
        "01_login.png",
        { en: "Login page — CGI IT Support Agent", fr: "Page de connexion — Agent de support IT CGI" },
        {
          title: { en: "Sign-in", fr: "Connexion" },
          notes: [
            {
              x: 25,
              y: 41,
              text: {
                en: "CGI IT support portal for employees and clients.",
                fr: "Portail de support IT CGI pour les collaborateurs et les clients.",
              },
            },
            {
              x: 74,
              y: 50,
              text: {
                en: "Sign-in with email and password; the API issues a JWT.",
                fr: "Connexion par email et mot de passe ; l'API délivre un JWT.",
              },
            },
          ],
        },
      ),
      cgiShot(
        "02_chat_empty.png",
        {
          en: "Chat: support domains, conversation history and the Guide / Explanation answer modes",
          fr: "Chat : domaines de support, historique des conversations et modes de réponse Guide / Explication",
        },
        {
          title: "Chat",
          notes: [
            {
              x: 59,
              y: 63,
              text: {
                en: "The user picks a support domain: network, system, Oracle, virtualisation or hosting.",
                fr: "L'utilisateur choisit un domaine de support : réseau, système, Oracle, virtualisation ou hébergement.",
              },
            },
            {
              x: 9,
              y: 45,
              text: {
                en: "Past conversations stay in the history, grouped by date.",
                fr: "Les conversations passées restent dans l'historique, groupées par date.",
              },
            },
            {
              x: 87,
              y: 11,
              text: {
                en: "Two answer modes: Guide (step by step) or Explanation.",
                fr: "Deux modes de réponse : Guide (pas à pas) ou Explication.",
              },
            },
          ],
        },
      ),
      cgiShot(
        "03_chat_active.png",
        { en: "Chat: a support conversation (demo data)", fr: "Chat : une conversation de support (données de démonstration)" },
        {
          title: { en: "Conversation", fr: "Conversation" },
          notes: [
            {
              x: 50,
              y: 30,
              text: {
                en: "When the request lacks details, the assistant asks a question first.",
                fr: "Quand la demande manque de détails, l'assistant pose d'abord une question.",
              },
            },
            {
              x: 45,
              y: 63,
              text: {
                en: "The answer gives steps taken from the knowledge-base procedure.",
                fr: "La réponse donne des étapes tirées de la procédure de la base de connaissances.",
              },
            },
            {
              x: 9,
              y: 28,
              text: {
                en: "Each conversation is saved and can be reopened from the history.",
                fr: "Chaque conversation est sauvegardée et peut être rouverte depuis l'historique.",
              },
            },
          ],
        },
      ),
      cgiShot(
        "04_admin_documents.png",
        {
          en: "Admin — Document management: PDF upload, domain selector, status filters and document table",
          fr: "Admin — Gestion des documents : upload PDF, sélecteur de domaine, filtres de statut et tableau des documents",
        },
        {
          title: "Documents",
          notes: [
            {
              x: 50,
              y: 44,
              text: { en: "Upload a PDF and pick its support domain.", fr: "Import d'un PDF avec choix de son domaine de support." },
            },
            {
              x: 30,
              y: 60,
              text: {
                en: "Filter by status: active, inactive, pending, error.",
                fr: "Filtres par statut : actifs, inactifs, en attente, erreur.",
              },
            },
            {
              x: 50,
              y: 76,
              text: {
                en: "Indexed knowledge base: PDF and Markdown files by domain and status.",
                fr: "Base de connaissances indexée : fichiers PDF et Markdown par domaine et statut.",
              },
            },
          ],
        },
      ),
      cgiShot(
        "05_admin_sources.png",
        {
          en: "Admin — Trusted web sources: add URL, label, domain; toggle active/inactive",
          fr: "Admin — Sources web de confiance : ajout URL, label, domaine ; activation/désactivation",
        },
        {
          title: { en: "Web sources", fr: "Sources web" },
          notes: [
            {
              x: 50,
              y: 22,
              text: { en: "Add a link: URL, label and support domain.", fr: "Ajout d'un lien : URL, libellé et domaine de support." },
            },
            {
              x: 45,
              y: 48,
              text: {
                en: "Domains the assistant may search on the web, when the user turns web search on in the chat.",
                fr: "Domaines autorisés pour la recherche web de l'assistant, quand l'utilisateur l'active dans le chat.",
              },
            },
          ],
        },
      ),
      cgiShot(
        "06_admin_users.png",
        {
          en: "Admin — User management: create client account, status filters, activate/deactivate",
          fr: "Admin — Gestion des utilisateurs : création de compte client, filtres de statut, activation/désactivation",
        },
        {
          title: { en: "Users", fr: "Utilisateurs" },
          notes: [
            {
              x: 32,
              y: 43,
              text: {
                en: "Create a client account with email and password.",
                fr: "Création d'un compte client avec email et mot de passe.",
              },
            },
            {
              x: 46,
              y: 68,
              text: {
                en: "Roles (Client, Super Admin) and account status: activate or deactivate.",
                fr: "Rôles (Client, Super Admin) et statut du compte : activation ou désactivation.",
              },
            },
          ],
        },
      ),
    ],
    hasCaseStudy: true,
  },
  {
    title: "DriftLedger",
    slug: "driftledger",
    description: {
      en: "Federated learning on 3–5 clients, drift detection, blockchain audit.",
      fr: "Federated learning sur 3 à 5 clients, drift détecté, audit blockchain.",
    },
    context: { en: "Federated learning · Concept drift · Blockchain", fr: "Federated learning · Concept drift · Blockchain" },
    categories: ["AI", "Data"],
    technologies: ["Python", "PyTorch", "Flower", "ADWIN", "Page-Hinkley", "Blockchain", "IPFS", "Streamlit"],
    image: null,
    github: null,
    demo: null,
    featured: false,
    hasCaseStudy: true,
    year: 2026,
    highlights: [
      { en: "Federated training with FedAvg (3–5 clients)", fr: "Entraînement fédéré FedAvg (3 à 5 clients)" },
      { en: "Drift detection: ADWIN & Page-Hinkley", fr: "Détection de drift : ADWIN et Page-Hinkley" },
      { en: "Divergent clients weighted or excluded", fr: "Clients divergents pondérés ou exclus" },
      { en: "Model hashes & metrics on blockchain / IPFS", fr: "Hash des modèles et métriques sur blockchain / IPFS" },
    ],
  },
  {
    title: { en: "Hospital Activity BI (Pilotage de l'activité hospitalière)", fr: "BI : Pilotage de l'activité hospitalière" },
    slug: "hospital-activity-bi",
    description: {
      en: "Pentaho ETL, ROLAP cube and Looker dashboards: 15.7% readmission rate.",
      fr: "ETL Pentaho, cube ROLAP et Looker, révélant 15,7 % de réadmissions.",
    },
    context: {
      en: "End-to-end BI project: ETL → Data Warehouse → dashboards",
      fr: "Projet BI de bout en bout : ETL → Data Warehouse → dashboards",
    },
    categories: ["Data"],
    technologies: ["Pentaho PDI", "Pentaho Mondrian", "ROLAP", "Looker Studio", "MySQL"],
    image: "/projects/live/hospital-activity-bi/01_patient_location.jpg",
    github: null,
    demo: null,
    featured: false,
    hasCaseStudy: true,
    year: 2025,
    highlights: [
      { en: "ETL pipelines (Pentaho PDI)", fr: "Pipelines ETL (Pentaho PDI)" },
      { en: "ROLAP data warehouse (Mondrian)", fr: "Data warehouse ROLAP (Mondrian)" },
      { en: "Looker Studio executive dashboards", fr: "Tableaux de bord Looker Studio" },
      { en: "Readmission rate: 15.7%", fr: "Taux de réadmission : 15,7 %" },
    ],
    gallery: [
      {
        src: "/projects/live/hospital-activity-bi/01_patient_location.jpg",
        alt: {
          en: "Patient location: share of patients by city (pie) and geographic distribution across US states (map)",
          fr: "Localisation des patients : répartition par ville (camembert) et distribution géographique par État américain (carte)",
        },
        width: 960,
        height: 492,
      },
      {
        src: "/projects/live/hospital-activity-bi/02_top_medications.jpg",
        alt: {
          en: "Top prescribed medications: ranking by number of prescriptions (Acetaminophen, Ibuprofen, Prednisone…)",
          fr: "Médicaments les plus prescrits : classement par nombre de prescriptions (Acétaminophène, Ibuprofène, Prednisone…)",
        },
        width: 800,
        height: 410,
      },
      {
        src: "/projects/live/hospital-activity-bi/03_medications_par_departement.jpg",
        alt: {
          en: "Medications per department: stacked breakdown of prescriptions across clinical departments",
          fr: "Médicaments par département : répartition empilée des prescriptions par service clinique",
        },
        width: 800,
        height: 395,
      },
      {
        src: "/projects/live/hospital-activity-bi/04_cout_medicaments.jpg",
        alt: {
          en: "Total medication cost: spend per drug, driven by high-cost antivirals (Sofosbuvir, Velpatasvir, Ustekinumab)",
          fr: "Coût total des médicaments : dépense par médicament, dominée par les antiviraux coûteux (Sofosbuvir, Velpatasvir, Ustekinumab)",
        },
        width: 800,
        height: 412,
      },
      {
        src: "/projects/live/hospital-activity-bi/05_top_procedures.jpg",
        alt: {
          en: "Top procedures performed: ranking by volume (outpatient visits, chronic-condition visits, blood collection…)",
          fr: "Procédures les plus réalisées : classement par volume (consultations externes, visites pour maladie chronique, prélèvements sanguins…)",
        },
        width: 800,
        height: 410,
      },
      {
        src: "/projects/live/hospital-activity-bi/06_cout_procedures.jpg",
        alt: {
          en: "Total procedure cost: procedures ranked by financial impact",
          fr: "Coût total des procédures : procédures classées par impact financier",
        },
        width: 800,
        height: 404,
      },
      {
        src: "/projects/live/hospital-activity-bi/07_tranche_age.jpg",
        alt: {
          en: "Predominant age group: patient distribution across 0-17, 18-35, 36-60 and 60+ buckets",
          fr: "Tranche d'âge prédominante : répartition des patients en 0-17, 18-35, 36-60 et 60 ans et plus",
        },
        width: 800,
        height: 393,
      },
      {
        src: "/projects/live/hospital-activity-bi/08_duree_sejour_departement.jpg",
        alt: {
          en: "Departments keeping patients longest: average length of stay per department",
          fr: "Départements qui retiennent le plus longtemps les patients : durée moyenne de séjour par service",
        },
        width: 1280,
        height: 664,
      },
      {
        src: "/projects/live/hospital-activity-bi/09_maladies_frequentes.jpg",
        alt: {
          en: "Most frequent conditions: top diagnoses by number of encounters (unspecified head injury, chest pain, shortness of breath…)",
          fr: "Maladies les plus fréquentes : principaux diagnostics par nombre de cas (traumatisme crânien non précisé, douleur thoracique, dyspnée…)",
        },
        width: 960,
        height: 495,
      },
      {
        src: "/projects/live/hospital-activity-bi/10_biologie_par_departement.jpg",
        alt: {
          en: "Lab-test consumption by department: medical biology volume, led by Emergency and Obstetrics & Gynecology",
          fr: "Consommation de biologie médicale par département : volume d'examens, dominé par les Urgences et la Gynécologie-Obstétrique",
        },
        width: 1280,
        height: 660,
      },
      {
        src: "/projects/live/hospital-activity-bi/11_examens_demandes.jpg",
        alt: {
          en: "Most requested lab tests: specimen-type mix (imaging, blood, tissue, urine)",
          fr: "Examens les plus demandés : répartition par type de prélèvement (imagerie, sang, tissu, urine)",
        },
        width: 1280,
        height: 656,
      },
      {
        src: "/projects/live/hospital-activity-bi/12_patients_chroniques.jpg",
        alt: {
          en: "Cost of chronic disease: average cost for chronic versus non-chronic patients",
          fr: "Coût des maladies chroniques : coût moyen des patients chroniques versus non chroniques",
        },
        width: 960,
        height: 494,
      },
      {
        src: "/projects/live/hospital-activity-bi/13_patients_readmis.jpg",
        alt: {
          en: "Readmission rate: 15.7% of patients readmitted versus 84.3% not readmitted",
          fr: "Taux de réadmission : 15,7 % de patients réadmis contre 84,3 % non réadmis",
        },
        width: 553,
        height: 366,
      },
      {
        src: "/projects/live/hospital-activity-bi/14_origine_ethnique.jpg",
        alt: {
          en: "Predominant ethnicity: patient count by ethnic group (Hispanic, White, Asian)",
          fr: "Appartenance ethnique prédominante : nombre de patients par groupe (hispanique, blanc, asiatique)",
        },
        width: 544,
        height: 385,
      },
    ],
  },
  {
    title: { en: "E-Learning Platform & Recommendation System", fr: "Plateforme E-Learning & système de recommandation" },
    slug: "recommandation-system",
    description: {
      en: "DocStorm: e-learning recommending courses from each learner's profile.",
      fr: "DocStorm : e-learning qui recommande des cours selon le profil.",
    },
    categories: ["AI", "Backend", "Frontend"],
    technologies: ["Python", "Flask", "SQLAlchemy", "SQLite", "React", "REST API", "JWT"],
    image: "/projects/live/recommandation-system/03_dashboard.png",
    github: null,
    demo: null,
    featured: false,
    year: 2025,
    highlights: [
      { en: "Full-stack course management", fr: "Gestion de cours full-stack" },
      { en: "Content-based recommendation engine", fr: "Moteur de recommandation basé sur le contenu" },
      { en: "Profiles, reviews & favorites", fr: "Profils, avis et favoris" },
      { en: "REST API + JWT auth", fr: "API REST + auth JWT" },
    ],
    gallery: [
      rsShot(
        "03_dashboard.png",
        { en: "Learner dashboard: recommended courses with filters and progress", fr: "Tableau de bord apprenant : cours recommandés avec filtres et progression" },
        3716,
        {
          title: { en: "Recommendations", fr: "Recommandations" },
          notes: [
          { x: 22, y: 30, text: { en: "Filters by domain, resource type and level.", fr: "Filtres par domaine, type de ressource et niveau." } },
          { x: 63, y: 21, text: { en: "Courses recommended from the learner's profile.", fr: "Cours recommandés à partir du profil de l'apprenant." } },
          { x: 22, y: 50, text: { en: "Learning progress and favorites.", fr: "Progression et favoris." } },
          ],
        },
      ),
      rsShot(
        "02_register.png",
        { en: "Registration form: name, email, domain of interest and learning objective", fr: "Formulaire d'inscription : nom, email, domaine d'intérêt et objectif d'apprentissage" },
        1800,
        {
          title: { en: "Sign-up", fr: "Inscription" },
        },
      ),
      rsShot(
        "08_admin_dashboard.png",
        { en: "Admin analytics dashboard: user, course and consultation KPIs", fr: "Tableau de bord analytique admin : KPI utilisateurs, cours et consultations" },
        4426,
        {
          title: { en: "Admin analytics", fr: "Analytique admin" },
          notes: [
          { x: 50, y: 19, text: { en: "Platform KPIs: users, courses, daily consultations, new sign-ups.", fr: "KPI de la plateforme : utilisateurs, cours, consultations du jour, inscriptions." } },
          { x: 36, y: 33, text: { en: "Consultations and favorites over time.", fr: "Consultations et favoris dans le temps." } },
          { x: 50, y: 64, text: { en: "Top 10 most-viewed courses with rating and favorites.", fr: "Top 10 des cours les plus consultés, avec note et favoris." } },
          ],
        },
      ),
      rsShot(
        "09_admin_courses.png",
        { en: "Admin course management: CRUD with search and filters", fr: "Gestion des cours admin : CRUD avec recherche et filtres" },
        2860,
        {
          title: { en: "Courses", fr: "Cours" },
        },
      ),
      rsShot(
        "10_admin_users.png",
        { en: "Admin user management: list, roles and account activation", fr: "Gestion des utilisateurs admin : liste, rôles et activation des comptes" },
        2826,
        {
          title: { en: "Users", fr: "Utilisateurs" },
        },
      ),
    ],
    hasCaseStudy: true,
  },
  {
    title: "StageFinder",
    slug: "stagefinder",
    description: {
      en: "A web app to search internship offers and manage applications.",
      fr: "Recherche d'offres de stage et gestion des candidatures.",
    },
    categories: ["Backend", "Frontend"],
    technologies: ["Laravel", "PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    image: "/projects/StageFinder/01_offres_stage.jpg",
    github: null,
    demo: null,
    featured: false,
    year: 2025,
    highlights: [
      { en: "Internship offers & applications", fr: "Offres de stage et candidatures" },
      "Laravel",
      { en: "Interactive frontend", fr: "Frontend interactif" },
    ],
    gallery: [
      {
        src: "/projects/StageFinder/01_offres_stage.jpg",
        alt: {
          en: "Internship listings with filters: field, city, type and salary",
          fr: "Liste des offres de stage avec filtres : domaine, ville, type et rémunération",
        },
        width: 1238,
        height: 731,
      },
      {
        src: "/projects/StageFinder/02_detail_offre.jpg",
        alt: {
          en: "Internship detail: company, period, location and required skills",
          fr: "Détail d'une offre : entreprise, période, lieu et compétences requises",
        },
        width: 800,
        height: 706,
      },
    ],
    hasCaseStudy: true,
  },
  {
    title: "FoodNow",
    slug: "foodnow",
    description: {
      en: "Food delivery for 4 roles, JWT security and live GPS over WebSockets.",
      fr: "Livraison de repas pour 4 rôles, JWT et suivi GPS via WebSockets.",
    },
    context: { en: "Team project · ENSAJ", fr: "Projet de groupe · ENSAJ" },
    categories: ["Backend", "Frontend"],
    technologies: ["Kotlin", "Android", "MVVM", "Spring Boot", "Spring Security", "JWT", "WebSockets", "Google Maps API"],
    image: "/projects/live/foodnow/01_home.jpg",
    github: "https://github.com/souhaib-coder/FoodNowMob",
    demo: null,
    featured: false,
    year: 2025,
    highlights: [
      { en: "Multi-role app (client, restaurant, driver, admin)", fr: "App multi-rôles (client, restaurant, livreur, admin)" },
      { en: "Real-time GPS delivery tracking", fr: "Suivi de livraison GPS temps réel" },
      { en: "Google Maps + WebSockets", fr: "Google Maps + WebSockets" },
      { en: "Admin portal & KPI dashboard", fr: "Portail admin et dashboard KPI" },
    ],
    gallery: [
      {
        src: "/projects/live/foodnow/01_home.jpg",
        alt: {
          en: "Home screen: daily-discount banner, famous restaurants and popular items",
          fr: "Écran d'accueil : bannière de réduction, restaurants populaires et plats vedettes",
        },
        width: 717,
        height: 1449,
      },
      {
        src: "/projects/live/foodnow/02_browse_restaurants.jpg",
        alt: {
          en: "Browse restaurants: search bar and list with ratings",
          fr: "Parcourir les restaurants : barre de recherche et liste avec notes",
        },
        width: 717,
        height: 1434,
      },
      {
        src: "/projects/live/foodnow/03_restaurant_detail.jpg",
        alt: {
          en: "Restaurant page: order, review and information tabs with the menu",
          fr: "Page restaurant : onglets commande, avis et informations avec le menu",
        },
        width: 717,
        height: 1442,
      },
      {
        src: "/projects/live/foodnow/04_add_to_cart.jpg",
        alt: {
          en: "Add to cart: item selection with the running cart total",
          fr: "Ajout au panier : sélection des plats avec le cumul du panier",
        },
        width: 717,
        height: 1466,
      },
      {
        src: "/projects/live/foodnow/05_payment.jpg",
        alt: {
          en: "Checkout: payment method selection (card or cash on delivery)",
          fr: "Paiement : choix du mode de règlement (carte ou espèces à la livraison)",
        },
        width: 718,
        height: 1452,
      },
      {
        src: "/projects/live/foodnow/06_my_orders.jpg",
        alt: {
          en: "Order tracking: active and past orders with their statuses",
          fr: "Suivi des commandes : commandes actives et passées avec leurs statuts",
        },
        width: 717,
        height: 1455,
      },
      {
        src: "/projects/live/foodnow/07_restaurant_dashboard.jpg",
        alt: {
          en: "Restaurant role: revenue dashboard with 7-day trend and KPIs",
          fr: "Rôle restaurant : tableau de bord des revenus, tendance 7 jours et KPI",
        },
        width: 717,
        height: 1442,
      },
      {
        src: "/projects/live/foodnow/08_driver_tracking.jpg",
        alt: {
          en: "Driver role: delivery on the map with start, arrive and delivered steps",
          fr: "Rôle livreur : livraison sur la carte avec les étapes démarrer, arriver, livré",
        },
        width: 718,
        height: 1470,
      },
    ],
    hasCaseStudy: true,
  },
  {
    title: { en: "Automobile Fleet Management", fr: "Gestion de Flotte Automobile" },
    slug: "fleet-management",
    description: {
      en: "Fleet manager: vehicles, bookings, maintenance, payments and roles.",
      fr: "Flotte : véhicules, réservations, entretiens, paiements et rôles.",
    },
    categories: ["Backend", "Frontend"],
    technologies: ["Spring Boot", "Spring MVC", "Thymeleaf", "Spring Security", "MySQL"],
    github: null,
    demo: null,
    featured: false,
    year: 2025,
    highlights: [
      { en: "Vehicles, reservations, maintenance & payments", fr: "Véhicules, réservations, entretiens et paiements" },
      { en: "Role-based access control (RBAC, manager/employee)", fr: "Contrôle d'accès par rôles (RBAC, gérant/employé)" },
      { en: "Automatic deadline notifications", fr: "Notifications automatiques d'échéance" },
      { en: "Interactive dashboard & PDF reports", fr: "Tableau de bord interactif et rapports PDF" },
      { en: "Team project with MARWA & Asmae", fr: "Projet en équipe avec MARWA et Asmae" },
    ],
    image: "/projects/live/fleet-management/02_gerant_home.png",
    gallery: [
      fleetShot(
        "02_gerant_home.png",
        { en: "Manager dashboard: vehicle, reservation, maintenance and payment KPIs", fr: "Tableau de bord gérant : KPI véhicules, réservations, entretiens et paiements" },
        {
          title: { en: "Dashboard", fr: "Tableau de bord" },
          notes: [
          { x: 50, y: 30, text: { en: "Live KPIs: available cars, ongoing reservations, pending maintenance, monthly payments.", fr: "KPI en direct : voitures disponibles, réservations en cours, entretiens en attente, paiements du mois." } },
          { x: 30, y: 55, text: { en: "Quick actions reserved to the manager role.", fr: "Actions rapides réservées au rôle gérant." } },
          ],
        },
      ),
      fleetShot(
        "03_voitures_list.png",
        { en: "Vehicle fleet: plate, model, year and status", fr: "Parc automobile : immatriculation, modèle, année et statut" },
        {
          title: { en: "Vehicles", fr: "Véhicules" },
          notes: [
          { x: 65, y: 30, text: { en: "Status of each car: available, reserved, in maintenance or out of service.", fr: "Statut de chaque voiture : disponible, réservée, en entretien ou hors service." } },
          { x: 81, y: 25, text: { en: "View, edit and delete actions.", fr: "Actions consulter, modifier et supprimer." } },
          ],
        },
      ),
      fleetShot(
        "07_reservations_list.png",
        { en: "Reservations: client, car, dates and status", fr: "Réservations : client, voiture, dates et statut" },
        {
          title: { en: "Reservations", fr: "Réservations" },
          notes: [
          { x: 53, y: 22, text: { en: "Booking period per client and car.", fr: "Période de location par client et par voiture." } },
          { x: 75, y: 46, text: { en: "Status changed inline: pending, confirmed, finished, cancelled, refused.", fr: "Statut modifié directement : en attente, confirmée, terminée, annulée, refusée." } },
          ],
        },
      ),
      fleetShot(
        "09_entretiens_list.png",
        { en: "Maintenance log: type, date, provider and cost", fr: "Journal d'entretien : type, date, prestataire et coût" },
        {
          title: { en: "Maintenance", fr: "Entretiens" },
          notes: [
          { x: 44, y: 31, text: { en: "Service type: oil change, inspection, tyres, repair.", fr: "Type d'intervention : vidange, visite technique, pneumatiques, réparation." } },
          { x: 84, y: 31, text: { en: "Provider and cost of each service.", fr: "Prestataire et coût de chaque intervention." } },
          ],
        },
      ),
      fleetShot(
        "10_paiements_list.png",
        { en: "Payments: amount, method and status per reservation", fr: "Paiements : montant, mode et statut par réservation" },
        {
          title: { en: "Payments", fr: "Paiements" },
          notes: [
          { x: 47, y: 27, text: { en: "Amount and date of each payment.", fr: "Montant et date de chaque paiement." } },
          { x: 81, y: 33, text: { en: "Method and status: paid or pending.", fr: "Mode et statut : payé ou en attente." } },
          ],
        },
      ),
      fleetShot(
        "14_users_or_access_denied.png",
        { en: "User management: roles and account status", fr: "Gestion des utilisateurs : rôles et statut des comptes" },
        {
          title: { en: "Users", fr: "Utilisateurs" },
          notes: [
          { x: 59, y: 49, text: { en: "Two roles enforced by Spring Security: manager and employee.", fr: "Deux rôles appliqués par Spring Security : gérant et employé." } },
          { x: 69, y: 75, text: { en: "Accounts can be deactivated.", fr: "Les comptes peuvent être désactivés." } },
          ],
        },
      ),
      fleetShot(
        "13_employe_home.png",
        { en: "Employee dashboard: the same data without the manager actions", fr: "Tableau de bord employé : les mêmes données sans les actions du gérant" },
        {
          title: { en: "Employee view", fr: "Vue employé" },
          notes: [
          { x: 40, y: 3, text: { en: "Employee menu: reservations, clients, maintenance and payments, no user management.", fr: "Menu employé : réservations, clients, entretiens et paiements, sans gestion des utilisateurs." } },
          ],
        },
      ),
    ],
    hasCaseStudy: true,
  },
];

export const projectFilters: Array<"All" | ProjectCategory> = ["All", "AI", "Data", "Backend", "Frontend", "Big Data"];
