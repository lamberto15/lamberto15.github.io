// Single source of truth for the site. LinkedIn, the GitHub README and the
// job boards are written from this file, so change wording here first.

export const profile = {
  name: "Lamberto Tamayo Jr.",
  title: "Backend & AI Engineer",
  statement: "Coding is the easy part now. Engineering is the job.",
  intro:
    "I build scalable backends and AI-powered products. I let AI write the repetitive code, so my time goes into the engineering that matters: architecture, scalability and reliability.",
  years: "5+",
  since: 2021,
  location: "Pangasinan, Philippines",
  timezone: "UTC+8",
  availability: "Open to remote or hybrid roles",
  roles: "Backend, AI and full-stack engineering roles",
  openTo: "Open to backend, AI and full-stack engineering roles, remote or hybrid.",
  email: "lambertotamayo15@gmail.com",
  github: "https://github.com/lamberto15",
  linkedin: "https://linkedin.com/in/lamberto15",
  photo: "/profile-photo.jpeg",
  coreStack: "NestJS, Node.js, TypeScript, PostgreSQL",
  aiWork: "RAG, AI agents and tool calling, chat assistants, data extraction",
  aiNote: "Every AI change goes through my review. I own the architecture, security and final quality.",
  aiIntro:
    "AI now writes most of the repetitive code: boilerplate, CRUD endpoints, DTOs, tests and docs. That means less time typing and more time engineering.",

  about: [
    {
      lead: "Backend first",
      text: "5+ years building production software: API design, system architecture and performance.",
    },
    {
      lead: "Microservice-ready",
      text: "NestJS backends made of modular services in Docker containers, built to scale out horizontally.",
    },
    {
      lead: "AI inside real apps",
      text: "RAG (AI that answers from company data), AI agents, chat assistants, summarization and data extraction.",
    },
    {
      lead: "AI-first development",
      text: "I work with Claude Code, Cursor and GitHub Copilot every day to plan, write, test, review and document code. I own the architecture and the quality.",
    },
    {
      lead: "Full-stack delivery",
      text: "Web apps with Next.js and React, mobile apps with React Native and Flutter.",
    },
  ],

  // `flow` is the path a request takes through the system, in order.
  // `short` is the label in the project legend.
  // `result` is optional: add a measured outcome and the page shows it.
  work: [
    {
      slug: "backend-platform",
      short: "Backend platform",
      name: "Microservice-ready backend platform",
      stack: ["NestJS", "PostgreSQL", "Redis", "Docker"],
      summary:
        "A modular backend that can split cleanly into microservices. It runs in Docker containers and scales horizontally, with Redis caching and consistent API contracts.",
      flow: ["Web and mobile clients", "NestJS API", "Feature modules", "Redis cache", "PostgreSQL"],
      result: "Used by 1,000+ people.",
    },
    {
      slug: "rag-tools",
      short: "RAG tools",
      name: "AI assistant and RAG tools",
      stack: ["NestJS", "OpenAI / Claude", "Python"],
      summary:
        "Internal tools that answer questions and write summaries from the company's own data. The backend finds the relevant records and documents, then the model writes an answer based on them. I also built data extraction and agents that call internal APIs, and compared models on accuracy, speed and cost before choosing one.",
      flow: ["Question", "NestJS backend", "Retrieve company records", "OpenAI or Claude", "Grounded answer"],
      result: "Used by 500+ employees.",
    },
    {
      slug: "automation",
      short: "Process automation",
      name: "Process automation",
      stack: ["Python", "FastAPI", "UiPath"],
      summary:
        "Repetitive business processes, automated with Python scripts, FastAPI services and UiPath bots.",
      flow: ["Manual process", "FastAPI service", "Python script or UiPath bot", "Finished task"],
      result: "10+ business processes automated.",
    },
    {
      slug: "voip",
      short: "VoIP calling",
      name: "Browser-based VoIP calling",
      stack: ["VICIdial", "Asterisk", "WebRTC", "NestJS", "React"],
      summary:
        "Voice calling that runs in the browser, connected to the company's VICIdial call center (built on Asterisk), with real-time call handling.",
      flow: ["React app in the browser", "WebRTC", "Asterisk", "VICIdial call center"],
      result: "Used by 500+ agents.",
    },
    {
      slug: "rewards-app",
      short: "Rewards app",
      name: "Employee engagement and rewards app",
      stack: ["Flutter", "Firebase", "NestJS", "Private blockchain"],
      summary:
        "A mobile app with mini-games and a token-based reward system on a private blockchain network, built to drive employee engagement.",
      flow: ["Flutter app", "NestJS and Firebase", "Private blockchain", "Token rewards"],
      result: "Used by 1,000+ employees.",
    },
  ],

  packages: [
    {
      name: "turbosheet",
      url: "https://www.npmjs.com/package/turbosheet",
      text: "Fast, streaming-first XLSX and CSV library for TypeScript. Runs on Node, Bun, Deno and browsers.",
      proof: "Writes 100,000 rows of 20 columns in 1.2 s. ExcelJS takes 6.6 to 7.6 s in the same benchmark.",
    },
    {
      name: "better-auth-adapter-prisma8",
      url: "https://www.npmjs.com/package/better-auth-adapter-prisma8",
      text: "Better Auth database adapter for Prisma 8. Works with PostgreSQL, SQLite, MySQL, MariaDB and MongoDB.",
      proof: "Passes Better Auth's official adapter test suite against a real database.",
    },
    {
      name: "turboword",
      url: "https://www.npmjs.com/package/turboword",
      text: "Lossless editing and merging of Word .docx files in pure TypeScript.",
      proof: "",
    },
    {
      name: "turbomerge",
      url: "https://www.npmjs.com/package/turbomerge",
      text: "Mail merge for Word .docx files without Microsoft Word.",
      proof: "",
    },
    {
      name: "exceljs-stream-utils",
      url: "https://www.npmjs.com/package/exceljs-stream-utils",
      text: "Streaming Excel read and write utilities on top of ExcelJS.",
      proof: "",
    },
  ],

  projects: [
    {
      name: "nestjs-monorepo-template",
      url: "https://github.com/lamberto15/nestjs-monorepo-template",
      text: "NestJS REST backend template: accounts, two-factor, OAuth, roles, API keys, audit log, idempotency, outbox, webhooks and queues.",
      kind: "On GitHub",
    },
    {
      name: "turboship",
      url: "https://github.com/lamberto15/turboship",
      text: "Claude skills for GitHub Actions CI/CD and npm releases that look up current versions when they run.",
      kind: "On GitHub",
    },
    {
      name: "Duesly",
      url: "https://duesly.lamby.dev",
      text: "Bill-splitting app for groups: a Next.js web app, an iOS and Android app in React Native (Expo), and an MCP server so AI assistants can record expenses and check balances.",
      kind: "Personal project",
    },
  ],

  skills: [
    { area: "Backend", tools: ["NestJS", "Node.js", "TypeScript", "Python", "FastAPI", "REST", "WebSockets", "Microservice architecture"] },
    { area: "AI and LLM", tools: ["OpenAI, Claude and Gemini APIs", "RAG", "AI agents and tool calling", "MCP", "LangChain", "Prompt engineering"] },
    { area: "AI-assisted development", tools: ["Claude Code", "Cursor", "GitHub Copilot", "Agentic coding workflows", "AI code review", "AI-generated tests and docs"] },
    { area: "Web", tools: ["Next.js", "React", "Tailwind CSS"] },
    { area: "Mobile", tools: ["React Native", "Flutter", "Dart", "Firebase"] },
    { area: "Data", tools: ["PostgreSQL", "MongoDB", "Redis"] },
    { area: "Cloud and DevOps", tools: ["AWS (EC2, S3, RDS, Lambda)", "Google Cloud", "Docker and Docker Compose", "Kubernetes", "Nginx", "CI/CD with GitHub Actions"] },
    { area: "Also", tools: ["VoIP with WebRTC, VICIdial and Asterisk", "Blockchain", "RPA (UiPath)"] },
  ],

  aiSplit: [
    { ai: "Boilerplate, CRUD, DTOs, config", me: "System design and architecture" },
    { ai: "Repetitive UI screens and widgets", me: "Scalability, performance and caching" },
    { ai: "First drafts of tests and docs", me: "Reliability, security and edge cases" },
    { ai: "Refactors and code migrations", me: "Data modeling and API contracts" },
    { ai: "Searching docs and examples", me: "Product decisions and business impact" },
  ],

  experience: [
    {
      role: "Software Developer",
      org: "Enterprise / professional services",
      period: "2022 to present",
      text: "Backend architecture with NestJS, AI R&D (RAG, assistants, agents), and full-stack delivery across web and mobile.",
    },
    {
      role: "Software Developer",
      org: "Software startup",
      period: "2021 to 2022",
      text: "Node.js and blockchain development in an Agile/Scrum team.",
    },
  ],
} as const;

export type Profile = typeof profile;
