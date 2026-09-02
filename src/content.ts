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
  location: string;
  period: string;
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
  role: "Software Engineer + Technical Product Builder",
  location: "Vancouver, BC",
  intro:
    "I build reliable backend systems, data-rich products, and interfaces that make complex technology feel useful. I study Computer Science and Statistics at UBC and work across engineering, cloud, AI, and product.",
  email: "gurneksandhu586@gmail.com",
  github: "https://github.com/longboi1875",
  linkedin: "https://www.linkedin.com/in/gurnek-sandhu/",
  resume: "/gurnek-sandhu-resume.pdf",
  experience: [
    {
      company: "Interac",
      title: "Software Developer Intern",
      location: "Toronto, ON",
      period: "May 2026 — Aug 2026",
      highlights: [
        "Shipped 12 Java/Spring Boot hotfixes supporting Chase Bank's production onboarding to Interac Direct.",
        "Built a shared idempotency model across payments, reversals, disputes, and chargebacks.",
        "Migrated 3 payment microservices to AWS while preserving existing integrations.",
        "Refactored 6 OpenAPI specifications across 24 endpoints, reducing contract code by 32%.",
      ],
    },
    {
      company: "Interac",
      title: "Technical Product Manager Intern",
      location: "Toronto, ON",
      period: "Jan 2026 — Apr 2026",
      highlights: [
        "Translated partner requirements into 50+ Jira stories for digital credential products serving TD Bank and the Government of Alberta.",
        "Mapped the digital credential market across Canada and international jurisdictions.",
        "Found a cross-platform signup bottleneck in a 47-stage funnel and drove a redesign that doubled enrollment.",
      ],
    },
    {
      company: "MASIV",
      title: "Software Engineer",
      location: "Calgary, AB",
      period: "May 2025 — Present",
      highlights: [
        "Built and launched Blitz, an industrial supply delivery platform, in 8 weeks using React, React Native, and Node.js.",
        "Built a RAG pipeline with OpenAI embeddings, Pinecone, and GPT that cut developer onboarding time by 50%.",
        "Rebuilt an ArcGIS pipeline across 50+ datasets, reducing load time from 30 to 6 seconds and memory use by 67%.",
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
    { label: "cloud_data", items: ["AWS", "Docker", "GitHub Actions", "PostgreSQL", "MongoDB", "Redis", "Oracle"] },
    { label: "systems", items: ["Distributed systems", "Microservices", "REST", "OpenAPI", "OAuth/OIDC", "RAG", "Pinecone"] },
    { label: "testing", items: ["JUnit", "Mockito", "Jest", "CI/CD", "Design review", "Technical documentation"] },
    { label: "product", items: ["Roadmaps", "PRDs", "User research", "Funnel analysis", "Prioritization", "Agile/Scrum"] },
  ],
  education: [
    { school: "University of British Columbia", program: "BSc, Computer Science + Statistics — Dean's List", period: "Expected May 2029" },
    { school: "Udacity", program: "Machine Learning Engineer Nanodegree", period: "Aug 2021" },
  ],
};
