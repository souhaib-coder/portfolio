import type { AgentTraceData } from "@/types";

/**
 * Scripted walkthrough of the CGI agentic RAG graph, shown on the featured
 * project card. It illustrates how the LangGraph supervisor routes a request;
 * it is not connected to the real system.
 */
export const cgiTrace: AgentTraceData = {
  slug: "cgi-agentic-rag",
  supervisor: {
    id: "supervisor",
    role: { en: "Routes each step to the right agent", fr: "Oriente chaque étape vers le bon agent" },
  },
  agents: [
    {
      id: "clarifier",
      role: { en: "Asks a follow-up question when the request is unclear", fr: "Pose une question quand la demande est floue" },
    },
    {
      id: "researcher",
      role: { en: "Searches the indexed PDFs and Jira tickets", fr: "Cherche dans les PDF indexés et les tickets Jira" },
    },
    {
      id: "guide",
      role: { en: "Turns retrieved passages into step-by-step help", fr: "Transforme les passages trouvés en aide pas à pas" },
    },
    {
      id: "escalator",
      role: { en: "Hands over to a human via a Jira ticket", fr: "Passe la main à un humain via un ticket Jira" },
    },
    {
      id: "concluder",
      role: { en: "Closes the conversation turn", fr: "Clôt le tour de conversation" },
    },
  ],
  // Main component of each "Architecture" layer in data/case-studies.ts that the agent runs on.
  // Every agent is a LangGraph node; the clarifier also pauses the React chat, the researcher queries Elasticsearch.
  uses: {
    supervisor: ["LangGraph"],
    clarifier: ["LangGraph", { en: "React chat", fr: "Chat React" }],
    researcher: ["LangGraph", "Elasticsearch 8"],
    guide: ["LangGraph"],
    escalator: ["LangGraph"],
    concluder: ["LangGraph"],
  },
  scenarios: [
    {
      label: { en: "Answer from docs", fr: "Réponse depuis la doc" },
      domain: { en: "network", fr: "réseau" },
      query: {
        en: "My VPN disconnects every few minutes since this morning.",
        fr: "Mon VPN se déconnecte toutes les quelques minutes depuis ce matin.",
      },
      steps: [
        {
          agent: "supervisor",
          text: {
            en: "The supervisor reads the request and decides which agent acts first. In a supervised StateGraph, control comes back here between agents.",
            fr: "Le superviseur lit la demande et choisit l'agent qui agit en premier. Dans un StateGraph supervisé, le contrôle revient ici entre chaque agent.",
          },
        },
        {
          agent: "researcher",
          text: {
            en: "Hybrid search in Elasticsearch: keyword matching (BM25) and semantic similarity (kNN) are fused with RRF, then a CrossEncoder reranks the passages.",
            fr: "Recherche hybride dans Elasticsearch : la correspondance par mots-clés (BM25) et la similarité sémantique (kNN) sont fusionnées par RRF, puis un CrossEncoder reclasse les passages.",
          },
        },
        {
          agent: "guide",
          text: {
            en: "The guide answers with steps grounded in the retrieved documentation, using an NVIDIA Nemotron model.",
            fr: "Le guide répond par des étapes fondées sur la documentation retrouvée, avec un modèle NVIDIA Nemotron.",
          },
        },
        {
          agent: "concluder",
          text: {
            en: "The turn is closed. Conversation state is checkpointed in PostgreSQL so it can be resumed.",
            fr: "Le tour est clos. L'état de la conversation est sauvegardé dans PostgreSQL pour pouvoir reprendre.",
          },
        },
      ],
    },
    {
      label: { en: "Needs clarification", fr: "Demande à préciser" },
      domain: { en: "system", fr: "système" },
      query: { en: "The server is not working.", fr: "Le serveur ne fonctionne pas." },
      steps: [
        {
          agent: "supervisor",
          text: {
            en: "The supervisor sees the request lacks key details (which server, what symptom).",
            fr: "Le superviseur voit qu'il manque des détails essentiels (quel serveur, quel symptôme).",
          },
        },
        {
          agent: "clarifier",
          text: {
            en: "Human-in-the-loop: the graph pauses with an interrupt and asks the user a question. It resumes from the saved state once they reply.",
            fr: "Humain dans la boucle : le graphe se met en pause avec un interrupt et pose une question à l'utilisateur. Il reprend depuis l'état sauvegardé dès sa réponse.",
          },
        },
        {
          agent: "researcher",
          text: {
            en: "With the clarified request, hybrid retrieval (BM25 + kNN + RRF, CrossEncoder rerank) finds the relevant procedure.",
            fr: "Avec la demande précisée, la recherche hybride (BM25 + kNN + RRF, reclassement CrossEncoder) trouve la procédure pertinente.",
          },
        },
        {
          agent: "guide",
          text: {
            en: "The guide answers with steps grounded in the retrieved documentation.",
            fr: "Le guide répond par des étapes fondées sur la documentation retrouvée.",
          },
        },
        {
          agent: "concluder",
          text: {
            en: "The turn is closed and its state checkpointed in PostgreSQL.",
            fr: "Le tour est clos et son état sauvegardé dans PostgreSQL.",
          },
        },
      ],
    },
    {
      label: { en: "Escalate to a human", fr: "Escalade vers un humain" },
      domain: "Oracle DB",
      query: {
        en: "Production Oracle database refuses all new connections.",
        fr: "La base Oracle de production refuse toutes les nouvelles connexions.",
      },
      steps: [
        {
          agent: "supervisor",
          text: {
            en: "The supervisor routes the request to retrieval first.",
            fr: "Le superviseur oriente d'abord la demande vers la recherche.",
          },
        },
        {
          agent: "researcher",
          text: {
            en: "Retrieval runs, but the knowledge base does not support a confident answer.",
            fr: "La recherche s'exécute, mais la base de connaissances ne permet pas une réponse fiable.",
          },
        },
        {
          agent: "escalator",
          text: {
            en: "Instead of guessing, the agent escalates: a pre-filled ticket is created in Jira Cloud for the support team.",
            fr: "Plutôt que de deviner, l'agent escalade : un ticket pré-rempli est créé dans Jira Cloud pour l'équipe support.",
          },
        },
        {
          agent: "concluder",
          text: {
            en: "The user is told a ticket was opened; the turn is closed and checkpointed.",
            fr: "L'utilisateur est informé de l'ouverture du ticket ; le tour est clos et sauvegardé.",
          },
        },
      ],
    },
  ],
};
