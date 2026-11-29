import type { ProjectCategory, ProjectData } from "@/types";
import type { Localized } from "@/i18n/config";

/** Screenshot under /public/projects/live/stream-etl (1600×900 PNG, dark UI). */
function streamLiveShot(file: string, alt: Localized, tone?: "dark") {
  return { src: `/projects/live/stream-etl/${file}`, alt, width: 1600, height: 900, ...(tone ? { tone } : {}) };
}

/** Screenshot under /public/projects/live/demand-forecasting-ml (1600×900 PNG, dark UI). */
function dfShot(file: string, alt: Localized) {
  return { src: `/projects/live/demand-forecasting-ml/${file}`, alt, width: 1600, height: 900, tone: "dark" as const };
}

/** Screenshot under /public/projects/live/recommandation-system (1600×900 PNG). */
function rsShot(file: string, alt: Localized) {
  return { src: `/projects/live/recommandation-system/${file}`, alt, width: 1600, height: 900 };
}

/** Screenshot under /public/projects/live/fleet-management (1600×900 PNG). */
function fleetShot(file: string, alt: Localized) {
  return { src: `/projects/live/fleet-management/${file}`, alt, width: 1600, height: 900 };
}

/** Screenshot under /public/projects/live/cgi-agentic-rag (1600×900 PNG). */
function cgiShot(file: string, alt: Localized) {
  return { src: `/projects/live/cgi-agentic-rag/${file}`, alt, width: 1600, height: 900, tone: "dark" as const };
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
      en: "A low-code platform to build real-time Kafka → Spark streaming pipelines by dragging and dropping blocks. The PySpark code is generated and deployed automatically on a Spark cluster.",
      fr: "Une plateforme low-code qui permet de construire des pipelines de streaming Kafka → Spark en glissant-déposant des blocs. Le code PySpark est généré et déployé automatiquement sur un cluster Spark.",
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
      "Parquet",
    ],
    image: "/projects/StreamETL/StreamETL.webp",
    imageTone: "dark",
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
    pipeline: ["Kafka", "ParseJSON", "GroupBy", "Aggregate", { en: "Kafka / Parquet", fr: "Kafka / Parquet" }],
    gallery: [
      streamLiveShot("01_editor.png", {
        en: "Pipeline editor: Kafka source, transformations and Parquet sink",
        fr: "Éditeur de pipeline : source Kafka, transformations et destination Parquet",
      }, "dark"),
      streamLiveShot("02_kafka_node_config.png", {
        en: "Kafka source configuration panel and live topic preview",
        fr: "Panneau de configuration de la source Kafka et aperçu du topic",
      }, "dark"),
      streamLiveShot("03_transform_config.png", {
        en: "Spark transformation configuration panel",
        fr: "Panneau de configuration d'une transformation Spark",
      }, "dark"),
      streamLiveShot("04_new_topic.png", {
        en: "Creating a Kafka topic from the sidebar",
        fr: "Création d'un topic Kafka depuis la barre latérale",
      }, "dark"),
      streamLiveShot("05_history.png", {
        en: "Pipeline version history stored in PostgreSQL",
        fr: "Historique des versions du pipeline stocké dans PostgreSQL",
      }, "dark"),
      streamLiveShot("06_generated_code.png", {
        en: "Generated PySpark Structured Streaming code overlay",
        fr: "Aperçu du code PySpark Structured Streaming généré",
      }, "dark"),
      streamLiveShot("07_execution_running.png", {
        en: "Pipeline execution launched on the Spark cluster",
        fr: "Exécution du pipeline lancée sur le cluster Spark",
      }, "dark"),
      streamLiveShot("08_editor_light.png", {
        en: "Pipeline designer in light theme",
        fr: "Concepteur de pipeline en thème clair",
      }),
      streamLiveShot("09_spark_master_ui.png", {
        en: "Spark Master web UI monitoring workers and jobs",
        fr: "Interface web Spark Master supervisant les workers et jobs",
      }),
      streamLiveShot("10_api_docs.png", {
        en: "FastAPI interactive OpenAPI documentation",
        fr: "Documentation interactive OpenAPI FastAPI du backend",
      }),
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
      en: "An intelligent, data-driven platform for predictive analysis of alumni career trajectories, built on web scraping and machine learning.",
      fr: "Une plateforme intelligente et data-driven d'analyse prédictive des trajectoires professionnelles des alumni, basée sur le web scraping et le machine learning.",
    },
    categories: ["AI", "Data", "Backend", "Frontend"],
    technologies: ["Python", "Scikit-learn", "Selenium", "LinkedIn Scraping", "SQL", "Pandas", "Power BI"],
    image: "/projects/ALUMNIeNSAJ/01_vue_globale.webp",
    github: null,
    demo: null,
    featured: false,
    year: 2025,
    highlights: [
      { en: "Temporal projection model", fr: "Modèle de projection temporelle" },
      { en: "LinkedIn scraping pipeline", fr: "Pipeline de scraping LinkedIn" },
      { en: "Multi-tab BI/ML dashboard", fr: "Dashboard multi-onglets BI/ML" },
      { en: "Post-PFE insertion & profiling", fr: "Insertion post-PFE et profiling" },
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
    title: { en: "Demand Forecasting ML (Danone internship)", fr: "Prévision de la demande ML (stage Danone)" },
    slug: "demand-forecasting-ml",
    description: {
      en: "A Python ML pipeline comparing 5 forecasting models (Random Forest, GRU, LSTM, historical baselines) on daily sales data, with rolling-origin backtesting, automated reporting and a dependency-free SVG chart.",
      fr: "Un pipeline ML Python comparant 5 modèles de prévision (Random Forest, GRU, LSTM, baselines historiques) sur des données de vente quotidiennes, avec backtest rolling-origin, reporting automatisé et graphique SVG sans dépendance.",
    },
    context: { en: "Internship · Danone Casablanca", fr: "Stage · Danone Casablanca" },
    categories: ["AI", "Data"],
    technologies: ["Python", "PyTorch", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
    image: "/projects/live/demand-forecasting-ml/01_model_comparison.png",
    imageTone: "dark",
    github: null,
    demo: null,
    featured: false,
    year: 2025,
    highlights: [
      { en: "5 models: RF, GRU, LSTM, week-lag, hist. mean", fr: "5 modèles : RF, GRU, LSTM, semaine précédente, moyenne hist." },
      { en: "Best model selected by backtest (Random Forest)", fr: "Meilleur modèle retenu par backtest (Random Forest)" },
      { en: "Rolling-origin backtest (leakage-proof)", fr: "Backtest rolling-origin (sans fuite de données)" },
      { en: "Automated CSV / JSON / SVG reports", fr: "Rapports CSV / JSON / SVG automatisés" },
      { en: "Public demo on synthetic data (Danone data is confidential)", fr: "Démo publique sur données synthétiques (données Danone confidentielles)" },
    ],
    pipeline: [
      { en: "Sales data", fr: "Données de vente" },
      "ETL + features",
      { en: "Rolling backtest", fr: "Backtest rolling" },
      { en: "5 models", fr: "5 modèles" },
      { en: "Reports (MAE, WAPE)", fr: "Rapports (MAE, WAPE)" },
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
      en: "A production-grade multi-agent RAG system for internal IT support at CGI: LangGraph StateGraph with 6 nodes, hybrid Elasticsearch retrieval (BM25 + kNN + RRF), NVIDIA Nemotron LLMs, real-time chat and human-in-the-loop interrupts.",
      fr: "Un système RAG multi-agents de niveau production pour le support IT interne chez CGI : StateGraph LangGraph à 6 nœuds, recherche hybride Elasticsearch (BM25 + kNN + RRF), LLM NVIDIA Nemotron, chat temps réel et interruptions human-in-the-loop.",
    },
    context: { en: "Internship · CGI Casablanca", fr: "Stage · CGI Casablanca" },
    categories: ["AI", "Backend", "Frontend"],
    technologies: ["Python", "LangGraph", "FastAPI", "PostgreSQL", "React", "Elasticsearch", "Docker", "NVIDIA Nemotron"],
    image: "/projects/live/cgi-agentic-rag/01_login.png",
    imageTone: "dark",
    github: null,
    demo: null,
    featured: true,
    year: 2026,
    highlights: [
      { en: "LangGraph multi-agent: supervisor, clarifier, researcher, guide, escalator, concluder", fr: "Multi-agent LangGraph : supervisor, clarifier, researcher, guide, escalator, concluder" },
      { en: "Hybrid Elasticsearch (BM25 + kNN + RRF) + CrossEncoder reranker", fr: "Elasticsearch hybride (BM25 + kNN + RRF) + reranker CrossEncoder" },
      { en: "Human-in-the-loop interrupt/resume", fr: "Interrupt/resume human-in-the-loop" },
      { en: "PDF + Jira CSV automated ingestion", fr: "Ingestion automatisée PDF + tickets Jira CSV" },
      { en: "LangSmith tracing + Docker deployment", fr: "Tracing LangSmith + déploiement Docker" },
    ],
    pipeline: [
      { en: "PDFs / Jira tickets", fr: "PDFs / tickets Jira" },
      "Elasticsearch",
      "LangGraph agent",
      { en: "FastAPI / JWT", fr: "FastAPI / JWT" },
      { en: "React chat UI", fr: "Interface chat React" },
    ],
    gallery: [
      cgiShot("01_login.png", { en: "Login page — CGI IT Support Agent", fr: "Page de connexion — Agent de support IT CGI" }),
      cgiShot("02_chat_empty.png", { en: "Chat interface: 5 support domain cards (network, system, Oracle DB, virtualisation, hosting)", fr: "Interface de chat : 5 cartes de domaine de support (réseau, système, Oracle DB, virtualisation, hébergement)" }),
      cgiShot("03_chat_active.png", { en: "Active conversation: Guide mode, message thread and HITL interrupt", fr: "Conversation active : mode Guide, fil de messages et interrupt HITL" }),
      cgiShot("04_admin_documents.png", { en: "Admin — Document management: PDF upload, domain selector, status filters and document table", fr: "Admin — Gestion des documents : upload PDF, sélecteur de domaine, filtres de statut et tableau des documents" }),
      cgiShot("05_admin_sources.png", { en: "Admin — Trusted web sources: add URL, label, domain; toggle active/inactive", fr: "Admin — Sources web de confiance : ajout URL, label, domaine ; activation/désactivation" }),
      cgiShot("06_admin_users.png", { en: "Admin — User management: create client account, status filters, activate/deactivate", fr: "Admin — Gestion des utilisateurs : création de compte client, filtres de statut, activation/désactivation" }),
    ],
    hasCaseStudy: true,
  },
  {
    title: { en: "Hospital Activity BI (Pilotage de l'activité hospitalière)", fr: "BI : Pilotage de l'activité hospitalière" },
    slug: "hospital-activity-bi",
    description: {
      en: "An end-to-end data architecture for steering hospital activity: ETL pipelines, a data warehouse and executive dashboards (bed occupancy, patient flows).",
      fr: "Une architecture de données de bout en bout pour piloter l'activité hospitalière : pipelines ETL, data warehouse et tableaux de bord décisionnels (occupation des lits, flux patients).",
    },
    context: { en: "End-to-end BI project: ETL → Data Warehouse → dashboards", fr: "Projet BI de bout en bout : ETL → Data Warehouse → dashboards" },
    categories: ["Data"],
    technologies: ["Pentaho PDI", "Pentaho Mondrian", "MySQL", "Power BI", "Looker Studio", "ROLAP"],
    image: null,
    github: null,
    demo: null,
    featured: false,
    year: 2025,
    highlights: [
      { en: "ETL pipelines (Pentaho PDI)", fr: "Pipelines ETL (Pentaho PDI)" },
      { en: "ROLAP data warehouse (Mondrian)", fr: "Data warehouse ROLAP (Mondrian)" },
      { en: "Executive dashboards", fr: "Tableaux de bord décisionnels" },
      { en: "Single source of truth", fr: "Source unique de vérité" },
    ],
    pipeline: [
      { en: "Source data", fr: "Données sources" },
      "ETL (PDI)",
      "Data Warehouse",
      "ROLAP",
      { en: "Dashboards", fr: "Tableaux de bord" },
    ],
  },
  {
    title: { en: "E-Learning Platform & Recommendation System", fr: "Plateforme E-Learning & système de recommandation" },
    slug: "recommandation-system",
    description: {
      en: "A full-stack e-learning application: courses, users, reviews and favorites, with a personalized recommendation engine serving learning resources.",
      fr: "Une application e-learning full-stack : cours, utilisateurs, avis et favoris, avec un moteur de recommandation personnalisé de ressources pédagogiques.",
    },
    categories: ["AI", "Backend", "Frontend"],
    technologies: ["Flask", "React", "SQLite", "REST API", "JWT"],
    image: "/projects/live/recommandation-system/00_home.png",
    github: null,
    demo: null,
    featured: false,
    year: 2025,
    highlights: [
      { en: "Full-stack course management", fr: "Gestion de cours full-stack" },
      { en: "Personalized recommendation engine", fr: "Moteur de recommandation personnalisé" },
      { en: "Profiles, reviews & favorites", fr: "Profils, avis et favoris" },
      { en: "REST API + JWT auth", fr: "API REST + auth JWT" },
    ],
    gallery: [
      rsShot("00_home.png", { en: "Landing page — DocStorm live app", fr: "Page d'accueil — Application DocStorm" }),
      rsShot("01_login.png", { en: "Login page — DocStorm e-learning platform", fr: "Page de connexion — Plateforme e-learning DocStorm" }),
      rsShot("03_dashboard.png", { en: "Learner dashboard: recommended courses catalog with search and filters", fr: "Tableau de bord apprenant : catalogue de cours recommandés avec recherche et filtres" }),
      rsShot("04_dashboard_filtered.png", { en: "Dashboard filtered by domain (e.g. Informatique)", fr: "Tableau de bord filtré par domaine (ex. Informatique)" }),
      rsShot("05_course_detail.png", { en: "Course detail page: PDF viewer, level badge and favorite toggle", fr: "Détail d'un cours : visionneuse PDF, badge de niveau et bouton favori" }),
      rsShot("06_favoris.png", { en: "Favorites list: saved courses for quick access", fr: "Liste des favoris : cours enregistrés pour un accès rapide" }),
      rsShot("07_profile.png", { en: "User profile: preferences, consultation history and account management", fr: "Profil utilisateur : préférences, historique de consultation et gestion du compte" }),
      rsShot("08_admin_dashboard.png", { en: "Admin analytics dashboard: user, course and consultation KPIs", fr: "Tableau de bord analytique admin : KPI utilisateurs, cours et consultations" }),
      rsShot("09_admin_courses.png", { en: "Admin course management: CRUD with search and filters", fr: "Gestion des cours admin : CRUD avec recherche et filtres" }),
      rsShot("10_admin_users.png", { en: "Admin user management: list, roles and account activation", fr: "Gestion des utilisateurs admin : liste, rôles et activation des comptes" }),
    ],
    hasCaseStudy: true,
  },
  {
    title: "StageFinder",
    slug: "stagefinder",
    description: {
      en: "A web application to search and manage internship offers: users, postings and applications, with a Laravel backend and an interactive frontend.",
      fr: "Une application web de recherche et de gestion d'offres de stage : utilisateurs, offres et candidatures, avec un backend Laravel et un frontend interactif.",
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
      en: "A multi-role food-delivery mobile app (customers, restaurants, drivers, admin): Android MVVM frontend, Spring Boot JWT backend, real-time GPS tracking.",
      fr: "Une application mobile de livraison de repas multi-rôles (clients, restaurants, livreurs, admin) : frontend Android MVVM, backend Spring Boot JWT, suivi GPS temps réel.",
    },
    context: { en: "Team project · ENSAJ", fr: "Projet de groupe · ENSAJ" },
    categories: ["Backend", "Frontend"],
    technologies: ["Kotlin", "Android", "MVVM", "Spring Boot", "JWT", "WebSockets", "Google Maps API"],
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
      en: "A web application for automobile fleet management: vehicles, reservations, maintenance and payments, with a role-based system (manager/employee), automatic deadline notifications, an interactive dashboard and PDF report generation, secured with Spring Security.",
      fr: "Une application web de gestion de flotte automobile : la gestion des véhicules, des réservations, des entretiens et des paiements, avec un système de rôles (gérant/employé), des notifications automatiques d'échéance, un tableau de bord interactif et la génération de rapports PDF, le tout sécurisé via Spring Security.",
    },
    categories: ["Backend", "Frontend"],
    technologies: ["Spring Boot", "Spring MVC", "Thymeleaf", "Spring Security", "MySQL"],
    github: null,
    demo: null,
    featured: false,
    year: 2025,
    highlights: [
      { en: "Vehicles, reservations, maintenance & payments", fr: "Véhicules, réservations, entretiens et paiements" },
      { en: "Role-based access (manager/employee)", fr: "Système de rôles (gérant/employé)" },
      { en: "Automatic deadline notifications", fr: "Notifications automatiques d'échéance" },
      { en: "Interactive dashboard & PDF reports", fr: "Tableau de bord interactif et rapports PDF" },
      { en: "Team project with MARWA & Asmae", fr: "Projet en équipe avec MARWA et Asmae" },
    ],
    image: "/projects/live/fleet-management/01_login.png",
    gallery: [
      fleetShot("01_login.png", { en: "Login page — Fleet management", fr: "Page de connexion — Gestion de flotte" }),
      fleetShot("02_gerant_home.png", { en: "Manager dashboard: vehicle KPIs, activity and quick links", fr: "Tableau de bord gérant : KPI véhicules, activité et liens rapides" }),
      fleetShot("03_voitures_list.png", { en: "Vehicle fleet list: status badges, model, plate and mileage", fr: "Liste du parc véhicules : badges de statut, modèle, immatriculation et kilométrage" }),
      fleetShot("04_voiture_detail.png", { en: "Vehicle detail: specs, reservation history and maintenance log", fr: "Détail véhicule : caractéristiques, historique de réservation et journal d'entretien" }),
      fleetShot("05_voiture_form.png", { en: "Add / edit vehicle form: brand, model, plate, year", fr: "Formulaire ajout / édition véhicule : marque, modèle, immatriculation, année" }),
      fleetShot("06_clients_list.png", { en: "Client list with search by name and contact info", fr: "Liste des clients avec recherche par nom et coordonnées" }),
      fleetShot("07_reservations_list.png", { en: "Reservations list: active and past bookings with status", fr: "Liste des réservations actives et passées avec statut" }),
      fleetShot("08_reservation_detail.png", { en: "Reservation detail: vehicle, client, dates and cost", fr: "Détail réservation : véhicule, client, dates et coût" }),
      fleetShot("09_entretiens_list.png", { en: "Maintenance list: scheduled and completed services", fr: "Liste des entretiens planifiés et effectués" }),
      fleetShot("10_paiements_list.png", { en: "Payments list: invoices, amounts and payment status", fr: "Liste des paiements : factures, montants et statut" }),
      fleetShot("11_notifications.png", { en: "Notification center: deadline alerts and messages", fr: "Centre de notifications : alertes d'échéance et messages" }),
      fleetShot("12_profile.png", { en: "User profile: edit personal info and change password", fr: "Profil utilisateur : modification des informations et changement de mot de passe" }),
      fleetShot("13_employe_home.png", { en: "Employee dashboard: limited role view", fr: "Tableau de bord employé : vue rôle limité" }),
      fleetShot("14_users_or_access_denied.png", { en: "Role-based access control: restricted manager-only route", fr: "Contrôle d'accès par rôle : route réservée au gérant" }),
    ],
    hasCaseStudy: true,
  },
];

export const projectFilters: Array<"All" | ProjectCategory> = ["All", "AI", "Data", "Backend", "Frontend", "Big Data"];
