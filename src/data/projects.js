// Single source of truth for projects. Copy follows the landing-page-design
// skill: plain sentences, no hyphens inside copy, no filler words.
// `link: null` means the project is not deployed; the card shows that instead of a dead link.

import devdocai from "../assets/projects/project14.webp";
import newsmail from "../assets/projects/project11.webp";
import depInspector from "../assets/dep-inspector.webp";
import invoicer from "../assets/projects/project13.webp";
import intelimail from "../assets/projects/project12.webp";
import hirewire from "../assets/projects/project-1.webp";
import pagepulse from "../assets/projects/2.webp";
import notify from "../assets/projects/5.webp";
import restaura from "../assets/projects/6.webp";
import reactin3d from "../assets/projects/9.webp";
import apiSentinel from "../assets/projects/api-sentinel.webp";
import complyNext from "../assets/projects/complynext.webp";

export const KINDS = ["All", "AI", "Full stack", "DevOps"];

// The DevDocAI case study gets its own section; it is not repeated in the grid.
export const CASE_STUDY = {
  name: "DevDocAI",
  tagline: "Engineering docs that write and update themselves",
  image: devdocai,
  github: "https://github.com/Nevin100/DevdocAI",
  link: "https://devdocai.nevinbali.me/",
  summary:
    "A production LangGraph system that reads a GitHub codebase, writes its engineering documentation, and keeps it current as the code changes. Deployed on AWS ECS Fargate behind Cloudflare and an ALB.",
  steps: [
    {
      title: "Read the codebase",
      body: "A diff aware parser walks each repo down to its syntax tree, so only files that changed since the last processed commit are parsed again.",
    },
    {
      title: "Agents draft the docs",
      body: "Six LangGraph agents split the work: batched LLM writing on a pool of Groq keys, Tavily research, and Qdrant retrieval to keep answers grounded.",
    },
    {
      title: "A human approves, then it stays current",
      body: "A PostgreSQL checkpointer pauses the graph for review before anything publishes. Merged pull requests trigger the next incremental run.",
    },
  ],
  facts: [
    { value: "6", label: "LangGraph agents" },
    { value: "50K+", label: "page views" },
    { value: "<1 min", label: "for a 20+ file repo" },
    { value: "7 parts", label: "built in public on dev.to" },
  ],
  series: "https://dev.to/nevin100/building-devdocai-an-ai-that-writes-your-docs-part-1-foundation-5cjh",
  tech: ["LangGraph", "FastAPI", "Groq", "Qdrant", "PostgreSQL", "Redis", "Next.js", "LangSmith", "MCP", "AWS ECS Fargate", "Cloudflare"],
};

export const PROJECTS = [
  {
    name: "API Sentinel",
    tagline: "API monitoring and debugging platform",
    kind: ["DevOps", "Full stack"],
    featured: true,
    image: apiSentinel,
    github: "https://github.com/Nevin100/API-Sentinel",
    link: "https://sentinel.nevinbali.me/",
    description:
      "Watches your endpoints around the clock, logs every request you fire, and breaks slow responses down phase by phase: DNS, TCP, TLS and time to first byte. When an endpoint keeps failing, it pings Discord before your users notice.",
    highlights: [
      "Uptime checks on a schedule, with p50, p95 and p99 latency and a daily heatmap",
      "A lightweight request tester with collections and per environment variables",
      "Prometheus metrics for Grafana, and Discord alerts that resolve themselves on recovery",
    ],
    tech: ["FastAPI", "Next.js", "PostgreSQL", "Redis", "Docker", "Prometheus", "Grafana", "APScheduler"],
  },
  {
    name: "ComplyNext",
    tagline: "RBI compliance intelligence for NBFCs",
    kind: ["AI", "Full stack"],
    featured: true,
    image: complyNext,
    github: "https://github.com/Nevin100/ComplyNext-Minor_Project",
    link: "https://comply-next-minor-project.vercel.app",
    description:
      "A multi tenant compliance platform for NBFCs and co operative banks. A deterministic rule engine classifies the loan book by RBI's exact day past due norms, and a RAG pipeline searches live scraped RBI circulars with cited sources.",
    highlights: [
      "Standard, SMA 0, 1, 2 and NPA classification, with misclassification flags",
      "LangGraph policy gap agents on Groq: retriever, comparer and explainer",
      "Circular change monitor every 12 hours, and an evaluation set of 25 NPA test cases",
    ],
    tech: ["FastAPI", "Next.js", "LangGraph", "Groq", "ChromaDB", "sentence-transformers", "SQLAlchemy", "BeautifulSoup"],
    note: "Minor project at MSIT, built with Sanidhya Vats and Ayush Tomer.",
  },
  {
    name: "NewsMail",
    tagline: "AI newsletter platform",
    metric: { value: "99.9%", label: "uptime on AWS ECS Fargate" },
    kind: ["AI", "DevOps"],
    featured: true,
    image: newsmail,
    github: "https://github.com/Nevin100/NewsMail",
    link: "https://newsmail.nevinbali.me/",
    description:
      "Writes newsletter content with Groq, scrapes tech news with Cheerio, and sends in bulk through Resend. Runs on AWS ECS Fargate with 99.9% uptime.",
    highlights: [
      "GitHub Actions pipeline with Docker builds and rolling deploys",
      "Cloudflare WAF, ALB routing and two tier rate limiting",
      "AWS Secrets Manager, so no credentials live in code",
    ],
    tech: ["MERN", "Groq", "Resend", "Docker", "AWS ECS Fargate", "ECR", "ALB", "Cloudflare", "CloudWatch"],
  },
  {
    name: "Invoicer v1",
    tagline: "Invoice and finance SaaS",
    kind: ["AI", "Full stack"],
    featured: true,
    image: invoicer,
    github: "https://github.com/Nevin100/Invoicer-v1",
    link: "https://invoicer.nevinbali.me/",
    description:
      "Invoices, expenses, clients and payments for freelancers and small businesses in one dashboard, with a credit based billing system: invoices, clients, expenses and AI reports each cost credits.",
    highlights: [
      "Razorpay payments and invoice status tracking",
      "Monthly and yearly analytics with Excel export",
      "AI business reports on Groq and Tavily: a 0 to 100 health score and a deal score per client",
    ],
    tech: ["Next.js", "TypeScript", "MongoDB", "Redux Toolkit", "Razorpay", "Recharts", "Groq", "Tavily"],
  },
  {
    name: "dep-inspector-cli",
    tagline: "DevOps security scanner on npm",
    metric: { value: "900+", label: "npm downloads in 30 days" },
    kind: ["DevOps"],
    featured: true,
    image: depInspector,
    github: "https://github.com/Nevin100/Dep-inspector-cli",
    link: "https://www.npmjs.com/package/dep-inspector-cli",
    description:
      "One command scans a Node.js or Python project for leaked secrets, vulnerable dependencies, Docker and CI issues, open ports, install hooks and secrets in git history. Now at v2.4.0, built and written up in public.",
    highlights: [
      "Python support, SBOM export, SARIF and a baseline mode for CI",
      "Multi model AI router for fix suggestions; scanning needs no API key",
      "Five post dev.to series from first publish to v2.4.0",
    ],
    tech: ["TypeScript", "Node.js", "Python", "Commander.js", "Groq", "SARIF"],
  },
  {
    name: "InteliMail",
    tagline: "AI cold email writer",
    kind: ["AI", "Full stack"],
    image: intelimail,
    github: "https://github.com/Nevin100/InteliMail-AI-Cold-Email-Generator",
    link: "https://intelimail.nevinbali.me/",
    description: "Generates formal, personalised cold emails in seconds using a Groq model.",
    tech: ["Next.js", "TypeScript", "shadcn/ui", "Groq"],
  },
  {
    name: "HireWire",
    tagline: "AI interview practice",
    kind: ["AI", "Full stack"],
    image: hirewire,
    github: "https://github.com/Nevin100/HireWire",
    link: "https://hirewire.nevinbali.me/",
    description: "Generates technical interview questions tailored to your role and experience level with Groq.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Groq"],
  },
  {
    name: "PagePulse",
    tagline: "Online bookstore",
    kind: ["Full stack"],
    image: pagepulse,
    github: "https://github.com/Nevin100/PagePulse",
    link: "https://pagepulse.nevinbali.me/",
    description: "A bookstore with user accounts, product management and an admin dashboard, secured with Firebase and JWT.",
    tech: ["React", "Node.js", "MongoDB", "Redux Toolkit", "Firebase"],
  },
  {
    name: "Notify",
    tagline: "Cloud notes",
    kind: ["Full stack"],
    image: notify,
    github: "https://github.com/Nevin100/Notify",
    link: "https://notify.nevinbali.me/",
    description: "A minimal notes app with tags, pinning, search and JWT authentication.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    name: "ReactIn3D",
    tagline: "3D Spline frontend",
    kind: ["Full stack"],
    image: reactin3d,
    github: "https://github.com/Nevin100/ReactIn3D",
    link: "https://react-in3-d.vercel.app/",
    description: "A 3D email landing page built with React, Tailwind CSS and Spline scenes.",
    tech: ["React", "Tailwind CSS", "Spline"],
  },
  {
    name: "Restaura",
    tagline: "Restaurant website",
    kind: ["Full stack"],
    image: restaura,
    github: "https://github.com/Nevin100/Restaura",
    link: "https://stately-sfogliatella-4529b5.netlify.app/",
    description: "A responsive restaurant site with animated menus and highlights.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
  },
];
