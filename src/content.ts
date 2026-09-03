export type Project = {
  slug: string;
  name: string;
  date: string;
  summary: string;
  detail: string;
  highlights: string[];
  stack: string[];
  repository: string;
  live?: string;
  recognition?: string;
};

export type ExperienceRole = {
  company: string;
  title: string;
  previousTitle?: string;
  location: string;
  period: string;
  previousPeriod?: string;
  stack: string[];
  metrics: { value: string; label: string }[];
  highlights: string[];
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type PortfolioData = {
  name: string;
  handle: string;
  role: string;
  location: string;
  intro: string;
  email: string;
  github: string;
  linkedin: string;
  resume: string;
  experience: ExperienceRole[];
  projects: Project[];
  skills: SkillGroup[];
  education: { school: string; program: string; period: string }[];
};

export const portfolio: PortfolioData = {
  name: "Gurnek Sandhu",
  handle: "gurnek",
  role: "Software Engineer",
  location: "Vancouver, BC",
  intro:
    "I study Computer Science and Statistics at UBC and build software across backend systems, data-heavy applications, and interactive web products. I'm currently a SWE at MASIV and previously worked on payments infrastructure at Interac.",
  email: "gurneksandhu586@gmail.com",
  github: "https://github.com/longboi1875",
  linkedin: "https://www.linkedin.com/in/gurnek-sandhu/",
  resume: "/gurnek-sandhu-resume.pdf",
  experience: [
    {
      company: "Interac",
      title: "Software Developer Intern",
      location: "Toronto, ON",
      period: "May 2026 - Aug 2026",
      stack: ["Java", "Spring Boot", "AWS", "OpenAPI", "Payments"],
      metrics: [
        { value: "12", label: "production hotfixes" },
        { value: "3", label: "services migrated to AWS" },
        { value: "24", label: "endpoints refactored" },
        { value: "−32%", label: "contract code" },
      ],
      highlights: [
        "Shipped 12 Java/Spring Boot hotfixes supporting Chase Bank's production onboarding to Interac Direct, resolving integration issues and keeping the merchant rollout on schedule.",
        "Built a shared idempotency model across payments, reversals, disputes, and chargebacks, using MySQL-backed request tracking to prevent transactions from being processed twice during retries.",
        "Migrated 3 payment microservices from Interac's legacy data centres to AWS, updating secrets, cryptographic keys, and environment configuration while keeping existing integrations running unchanged.",
        "Refactored 6 OpenAPI specifications spanning 24 endpoints, consolidating 54 duplicated API components and reducing contract code 32% across Interac Direct services.",
      ],
    },
    {
      company: "Interac",
      title: "Technical Product Manager Intern",
      location: "Toronto, ON",
      period: "Jan 2026 - Apr 2026",
      stack: ["Digital Credentials", "Jira", "Market Research"],
      metrics: [
        { value: "50+", label: "partner stories delivered" },
        { value: "47", label: "funnel stages mapped" },
        { value: "2×", label: "enrollment after redesign" },
      ],
      highlights: [
        "Translated partner requirements into 50+ Jira stories and acceptance criteria, enabling an 8-engineer backend and mobile team to deliver digital credential products for TD Bank and the Government of Alberta.",
        "Mapped the digital credential market across Canada and internationally, identifying priority use cases, regulators, standards bodies, and industry stakeholders to focus Interac's product and government-engagement strategy.",
        "Built a 47-stage Power Query funnel for an Interac-FCT digital verification pilot for home purchases; identified a mobile-to-web-to-mobile signup bottleneck and drove a redesign that doubled enrollment volume.",
        "Conducted UserTesting interviews with Interac's UX Research team, translating feedback on small-business identity verification into product opportunities in age-restricted commerce and vehicle sales.",
      ],
    },
    {
      company: "MASIV",
      title: "Software Engineer",
      previousTitle: "Software Engineering Intern",
      location: "Calgary, AB",
      period: "Aug 2025 - Present",
      previousPeriod: "May 2025 - Aug 2025",
      stack: ["React", "React Native", "Node.js", "OpenAI", "Pinecone", "ArcGIS"],
      metrics: [
        { value: "8 wk", label: "Blitz built + launched" },
        { value: "−50%", label: "developer onboarding time" },
        { value: "30→6 s", label: "dataset load time" },
        { value: "−67%", label: "memory use" },
      ],
      highlights: [
        "Built and launched Blitz, an industrial supply delivery platform, in 8 weeks using React, React Native, and Node.js.",
        "Built a RAG pipeline using OpenAI Embeddings, Pinecone, and GPT that let developers query internal documentation in natural language, cutting onboarding time by 50%.",
        "Rebuilt the ArcGIS data-loading pipeline for Superstudio, a browser-based architecture and housing-development platform, reducing load time across 50+ geospatial datasets from 30 to 6 seconds and cutting memory usage by 67%.",
      ],
    },
  ],
  projects: [
    {
      slug: "calgary",
      name: "Calgary 3D Dashboard",
      date: "2025",
      summary: "An interactive 3D city explorer built from Calgary open data.",
      detail:
        "A full-stack geospatial visualization that turns building footprints and property assessment data into an explorable 3D map with attribute inspection, map styles, and natural-language filtering.",
      highlights: ["3D building footprints and heights", "AI-assisted natural-language filters", "Property, zoning, and land-use exploration"],
      stack: ["React", "TypeScript", "Three.js", "Deck.gl", "Flask", "GeoPandas"],
      repository: "https://github.com/longboi1875/Calgary_3D_Dashboard",
      live: "https://longboi1875.github.io/Calgary_3D_Dashboard/",
    },
    {
      slug: "wildcan",
      name: "WildCan",
      date: "2025",
      summary: "Real-time wildfire intelligence powered by NASA satellite data.",
      detail:
        "A responsive wildfire monitoring product that ingests NASA FIRMS detections, stores current fire records, and presents locations, time filters, and local context through an interactive map.",
      highlights: ["Hourly ingestion pipeline", "10,000+ wildfire records", "24/48/72-hour geospatial filters"],
      stack: ["Python", "Flask", "MongoDB", "Mapbox GL", "NASA FIRMS"],
      repository: "https://github.com/longboi1875/WildCan-nwHacks2025",
      live: "https://longboi1875.github.io/WildCan-nwHacks2025/",
      recognition: "nwHacks 2025",
    },
    {
      slug: "dungeon",
      name: "DungeonScholar",
      date: "2024",
      summary: "A dungeon-crawling study game that makes flashcards feel like combat.",
      detail:
        "A browser RPG where correct answers damage monsters, incorrect answers cost health, and progress earns in-game currency. Built and pitched by a four-person team during HackCamp.",
      highlights: ["Turn-based combat", "Custom question sets", "Persistent browser progress"],
      stack: ["JavaScript", "HTML/CSS", "Figma", "localStorage"],
      repository: "https://github.com/jessicapatricia012/Dungeon-Scholar-Web-Game",
      live: "https://devpost.com/software/dungeonscholar",
      recognition: "HackCamp 2024 winner",
    },
    {
      slug: "wallet",
      name: "Wallet Transfer Service",
      date: "2026",
      summary: "A production-minded Spring Boot API for safe, idempotent money movement.",
      detail:
        "A layered Java service for user wallets, deposits, and transfers, with transaction safety, idempotency keys, request validation, structured errors, OpenAPI documentation, and automated tests.",
      highlights: ["Idempotent transfer API", "Centralized validation and error handling", "13 unit and integration tests"],
      stack: ["Java 17", "Spring Boot", "JPA", "OpenAPI", "JUnit", "H2"],
      repository: "https://github.com/longboi1875/Wallet-Transfer-Service",
    },
  ],
  skills: [
    { label: "languages", items: ["Java", "Python", "TypeScript", "JavaScript", "C/C++", "SQL", "R", "Bash"] },
    { label: "backend", items: ["Spring Boot", "Spring Batch", "JPA/Hibernate", "Node.js", "Express", "Flask", "FastAPI"] },
    { label: "frontend", items: ["React", "React Native", "Three.js", "Deck.gl", "Mapbox GL"] },
    { label: "data", items: ["PostgreSQL", "Oracle", "MongoDB", "Redis", "Pinecone"] },
    { label: "infra", items: ["AWS", "Docker", "GitHub Actions", "CI/CD"] },
    { label: "systems", items: ["Distributed systems", "Microservices", "REST", "OpenAPI", "OAuth/OIDC", "RAG"] },
    { label: "testing", items: ["JUnit", "Mockito", "Jest"] },
  ],
  education: [
    { school: "University of British Columbia", program: "BSc, Computer Science + Statistics · Dean's List", period: "Expected May 2029" },
    { school: "Udacity", program: "Machine Learning Engineer Nanodegree", period: "Aug 2021" },
  ],
};
