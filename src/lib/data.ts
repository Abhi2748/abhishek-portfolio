export const NAV_SECTIONS = [
  { id: "sec-hero", num: "01", label: "home" },
  { id: "sec-stats", num: "02", label: "impact" },
  { id: "sec-projects", num: "03", label: "work" },
  { id: "sec-exp", num: "04", label: "log" },
  { id: "sec-contact", num: "05", label: "shell" },
] as const;

export const TICKER_ITEMS = [
  "LangGraph",
  "Multi-Agent Systems",
  "RAG Pipelines",
  "Claude API",
  "Model Routing",
  "LLM Evaluation",
  "FastAPI",
  "pgvector",
] as const;

export const TRACE_LINES = [
  {
    t: "00:00.012",
    tag: "[router]",
    accent: true,
    text: "query received → routing to claude-sonnet-4",
  },
  {
    t: "00:00.181",
    tag: "[memory]",
    accent: false,
    text: "pgvector: 3 projects, 4 metrics retrieved",
  },
  {
    t: "00:00.907",
    tag: "[eval]",
    accent: false,
    text: "guardrails passed · citations verified",
  },
  {
    t: "00:01.348",
    tag: "[done]",
    accent: true,
    text: "spatial layer online — scroll to fly ✓",
  },
] as const;

export const STATS = [
  { value: "97.0%", label: "structural accuracy, SQL generation" },
  { value: "100–570×", label: "cost reduction per query" },
  { value: "95%", label: "RAG retrieval accuracy, up from 74%" },
  { value: "<1.5s", label: "end-to-end response time" },
] as const;

export const PIPE_NODES = [
  "safety",
  "tone",
  "response",
  "consistency",
] as const;

export type Project = {
  title: string;
  role?: string;
  link: { href: string; label: string };
  problem: string;
  approach: string;
  result: string;
  pipeline?: boolean;
};

export const PROJECTS: Project[] = [
  {
    title: "AlterEGO",
    role: "Founder & AI Engineer · Jan 2026 – Present",
    link: { href: "https://get-alter-ego.com/", label: "get-alter-ego.com ↗" },
    problem:
      "Personal AI companions feel generic — no memory, no consistent persona, and unpredictable latency and cost at scale.",
    approach:
      "14 LangChain/LangGraph agents with multi-model routing (Claude Sonnet 4, Haiku 4.5, GPT-4o-mini), pgvector semantic memory, and a 4-node chat pipeline. Full-stack solo build: FastAPI, React Native, Supabase.",
    result:
      "Context-adaptive responses in under 1.5s end-to-end, with eval-gated prompt changes and full tracing across 21 LLM call sites.",
    pipeline: true,
  },
  {
    title: "LangGraph Multi-Agent JSON-to-SQL Generator",
    link: {
      href: "https://llm-sql-generator.vercel.app/",
      label: "llm-sql-generator.vercel.app ↗",
    },
    problem:
      "LLM-generated Snowflake SQL is expensive and unreliable — free-form generation drifts on structure and burns tokens per query.",
    approach:
      "A deterministic SQL-compilation pipeline: multi-agent LangGraph flow emits structured JSON, compiled to SQL by rule — the model plans, the compiler writes.",
    result:
      "97.0% structural accuracy vs 93.7% baseline, at 100–570× lower cost per query than Snowflake Cortex Analyst.",
  },
  {
    title: "ClaimDesk",
    link: {
      href: "https://claimdesk-sage.vercel.app/",
      label: "claimdesk-sage.vercel.app ↗",
    },
    problem:
      "Insurance litigation teams dig through dense policy documents by hand; naive RAG missed a quarter of relevant passages.",
    approach:
      "An AI case workspace with hybrid dense + BM25 retrieval, citation-verified coverage opinions, and a CI-gated eval harness on every change.",
    result:
      "Retrieval accuracy improved from 74% to 95%, with every coverage opinion grounded in verifiable citations.",
  },
];

export const EXPERIENCE = [
  {
    active: true,
    date: "Sept 2025 – Present",
    title: "AI Engineer · ShrinQ",
    description:
      "Production LLM applications with LangChain, LangGraph, and FastAPI — pgvector retrieval, continuous evaluation, and observability across Dockerized AWS deploys.",
  },
  {
    active: false,
    date: "Jun 2025 – Aug 2025",
    title: "Business Analyst Intern · ValueHealth Inc",
    description:
      "Requirements, data preparation, and conversational-flow design for an in-app chatbot.",
  },
  {
    active: false,
    date: "Mar 2024 – May 2025",
    title: "AI/ML Engineer · University of Colorado Boulder",
    description:
      "End-to-end RAG over 1,200+ pages of institutional docs; FAISS index with incremental updates (8 min → <10 s re-index).",
  },
] as const;

export const SKILL_CLUSTERS = [
  {
    title: "Claude Platform",
    items: [
      "Claude Enterprise · Projects · Skills",
      "Cowork · Claude Code · Claude Design",
      "MCP connectors",
      "Prompt engineering",
      "Agentic workflows",
      "Claude API",
    ],
  },
  {
    title: "LLM & GenAI",
    items: [
      "Multi-Agent Systems · RAG Pipelines",
      "LangChain · LangGraph",
      "Anthropic SDK · OpenAI SDK",
      "FAISS",
      "LLM Evaluation · Guardrails",
      "Model Routing",
    ],
  },
  {
    title: "Engineering",
    items: [
      "Python · FastAPI",
      "PostgreSQL",
      "React Native · TypeScript",
      "Docker · AWS",
      "CI/CD",
    ],
  },
] as const;

export const LINKS = {
  github: "https://github.com/Abhi2748",
  linkedin: "https://www.linkedin.com/in/abhishek-reddy-1872b3220",
  email: "abhireddy2748@gmail.com",
  location: "Holly Springs, NC",
} as const;
