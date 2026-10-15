export type Project = {
  slug: string;
  name: string;
  date?: string;
  summary: string;
  detail: string;
  highlights: string[];
  stack: string[];
  repository?: string;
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
    "I study Computer Science and Statistics at UBC and build software across backend systems, robotics, autonomy, and interactive products. I'm currently a software engineer at MASIV and previously worked on payments infrastructure and digital credentials at Interac.",
  email: "gurneksandhu586@gmail.com",
  github: "https://github.com/longboi1875",
  linkedin: "https://www.linkedin.com/in/gurnek-sandhu/",
  resume: "/gurnek-sandhu-google-resume-2026-10.pdf",
  experience: [
    {
      company: "MASIV",
      title: "Software Engineer",
      previousTitle: "Software Engineering Intern",
      location: "Calgary, AB",
      period: "Sep 2025 - Present",
      previousPeriod: "May 2025 - Aug 2025",
      stack: ["React", "React Native", "Node.js", "OpenAI", "Pinecone", "ArcGIS"],
      metrics: [
        { value: "8 wk", label: "initial product shipped" },
        { value: "−50%", label: "developer onboarding time" },
        { value: "30→6 s", label: "dataset load time" },
        { value: "−46%", label: "memory use" },
      ],
      highlights: [
        "Built and launched the original Blitz delivery platform in 8 weeks with React, React Native, and Node.js, then helped carry the product into its current procurement-platform pivot.",
        "Built a RAG pipeline using OpenAI Embeddings, Pinecone, and GPT that let developers query internal documentation in natural language, cutting onboarding time by 50%.",
        "Rebuilt the ArcGIS data-loading pipeline for Superstudio, a browser-based architecture and housing-development platform, reducing load time across 50+ geospatial datasets from 30 to 6 seconds and cutting memory usage by 46%.",
      ],
    },
    {
      company: "Interac",
      title: "Software Developer Intern",
      location: "Toronto, ON",
      period: "May 2026 - Aug 2026",
      stack: ["Java", "Spring Boot", "MySQL", "AWS", "Payments"],
      metrics: [
        { value: "12", label: "production hotfixes" },
        { value: "3", label: "services migrated to AWS" },
        { value: "4", label: "payment flows protected" },
      ],
      highlights: [
        "Shipped 12 Java/Spring Boot hotfixes supporting Chase Bank's production onboarding to Interac Direct, resolving integration issues and keeping the merchant rollout on schedule.",
        "Built a shared idempotency model across payments, reversals, disputes, and chargebacks, using MySQL-backed request tracking to prevent transactions from being processed twice during retries.",
        "Migrated 3 payment microservices from Interac's legacy data centres to AWS, updating secrets, cryptographic keys, and environment configuration while keeping existing integrations running unchanged.",
      ],
    },
    {
      company: "Interac",
      title: "Technical Product Manager Intern",
      location: "Toronto, ON",
      period: "Jan 2026 - Apr 2026",
      stack: ["Digital Credentials", "Jira", "UserTesting", "Product Research"],
      metrics: [
        { value: "50+", label: "Jira stories delivered" },
        { value: "8", label: "engineers enabled" },
        { value: "2", label: "enterprise partners" },
      ],
      highlights: [
        "Translated partner requirements into 50+ Jira stories and acceptance criteria, enabling an 8-engineer backend and mobile team to deliver digital credential products for TD Bank and the Government of Alberta.",
        "Conducted UserTesting interviews with Interac's UX Research team, translating feedback on small-business identity verification into product opportunities in age-restricted commerce and vehicle sales.",
      ],
    },
  ],
  projects: [
    {
      slug: "skylink",
      name: "SkyLink",
      date: "Aug 2026",
      summary: "A simulation-only drone ground station built to stay reliable under degraded network conditions.",
      detail:
        "Built a simulation-only drone ground station connecting a React/TypeScript dashboard to PX4 SITL in Gazebo through MAVSDK and MAVLink, with live telemetry, waypoint missions, flight commands, logging, and replay.",
      highlights: [
        "Implemented retry-safe FastAPI/asyncio command handling with persisted UUIDs, acknowledgement tracking, payload-conflict detection, and duplicate suppression.",
        "Built a bidirectional UDP impairment relay for loss, latency, jitter, and duplication.",
        "Benchmarked 100 commands per profile at 96–100% success under up to 30% packet loss and validated arm, takeoff, land, missions, link loss, and recovery in PX4 SITL.",
      ],
      stack: ["PX4 SITL", "MAVLink", "Python", "FastAPI", "React", "TypeScript"],
      repository: "https://github.com/longboi1875/Drone-Ground-Control-System-",
    },
    {
      slug: "rover",
      name: "ROS 2 Autonomous Rover",
      date: "Aug 2026",
      summary: "A six-package autonomous rover simulation with mapping, navigation, missions, and safety interlocks.",
      detail:
        "Built a 6-package autonomous rover simulation in Gazebo, integrating 360-degree LiDAR, IMU, wheel odometry, TF transforms, SLAM mapping, and Nav2 path planning.",
      highlights: [
        "Developed a Python mission manager using ROS 2 actions to execute multi-waypoint missions with progress reporting, cancellation, and navigation-failure handling.",
        "Implemented a C++ safety interlock that monitored LiDAR health and blocked drive commands when sensor data was stale for more than 750 ms.",
      ],
      stack: ["C++", "Python", "ROS 2", "Gazebo", "Nav2", "SLAM Toolbox"],
      repository: "https://github.com/longboi1875/ROS2-Autonomous-Rover",
    },
    {
      slug: "sumer-singh",
      name: "Sumer Singh Studio",
      summary: "An interactive digital portfolio for a post-digital design studio.",
      detail:
        "Translated the studio's architectural philosophy into an interactive front end with draggable, resizable liquid-glass windows and a dynamic Three.js fluid simulation that follows the cursor.",
      highlights: [
        "Engineered the front end as an interactive art piece rather than a conventional static portfolio.",
        "Built a fluid, exploratory window system inspired by the studio's futuristic architectural work.",
      ],
      stack: ["Three.js", "JavaScript", "Interactive UI", "Fluid Simulation"],
      live: "https://www.sumersingh.com",
    },
    {
      slug: "home-ai",
      name: "H-O-M-E.ai",
      summary: "A research-backed platform for urban analysis and generative housing design.",
      detail:
        "Engineered core visualization features that connect geospatial data and 3D modeling, allowing users to design and place prefabricated housing structures on real land plots.",
      highlights: [
        "Integrated ArcGIS data with interactive Three.js visualization.",
        "Connected abstract urban-planning data to human-scale housing design decisions.",
      ],
      stack: ["ArcGIS API", "Three.js", "Geospatial Data", "3D Visualization"],
      live: "https://www.h-o-m-e.ai",
    },
    {
      slug: "mtharu",
      name: "Mtharu",
      summary: "A bespoke e-commerce platform for a research-led luxury furniture brand.",
      detail:
        "Engineered the storefront from the ground up to move beyond a templated Shopify experience, pairing a high-end front-end redesign with a custom inventory dashboard and Stripe payment backend.",
      highlights: [
        "Built a custom administration experience for inventory management.",
        "Integrated Stripe payments while preserving full ownership of the brand's digital presence.",
      ],
      stack: ["E-commerce", "Stripe", "Admin Dashboard", "Frontend Engineering"],
      live: "https://www.mtharu.com",
    },
    {
      slug: "mercedes-singh",
      name: "Mercedes and Singh",
      summary: "A central digital hub for a multidisciplinary design and fabrication company.",
      detail:
        "Replaced a restrictive Weebly site with a unified platform that acts as a professional, extensible anchor for the company's design, fabrication, and innovation ventures.",
      highlights: [
        "Designed and developed a cohesive digital identity across multiple business ventures.",
        "Created a flexible foundation that can grow with the company.",
      ],
      stack: ["Frontend Engineering", "Web Design", "Platform Migration"],
      live: "https://www.mercedesandsingh.com",
    },
    {
      slug: "heimdall-athena",
      name: "HEIMDALL & ATHENA",
      summary: "Two internal AI assistants for developer knowledge and business intelligence.",
      detail:
        "Independently built HEIMDALL as a conversational onboarding knowledge base and ATHENA as an agentic assistant that analyzes business plans and identifies sales leads.",
      highlights: [
        "Created self-directed tools in response to concrete onboarding and sales-workflow inefficiencies.",
        "Applied retrieval-augmented generation and agentic workflows to internal business problems.",
      ],
      stack: ["LangChain", "OpenAI API", "Pinecone", "RAG", "AI Agents"],
      recognition: "Internal systems",
    },
    {
      slug: "climate",
      name: "Climate Prediction at YVR",
      summary: "An end-to-end cloud machine-learning pipeline for Vancouver temperature forecasting.",
      detail:
        "Cleaned and normalized Canadian climate-history data, isolated the Vancouver time series, trained and tuned a DeepAR forecasting model, and deployed it as an AWS SageMaker endpoint.",
      highlights: [
        "Built the full pipeline from raw preprocessing and feature selection through model deployment.",
        "Processed endpoint output and validated that the model's MSE outperformed a moving-average baseline.",
      ],
      stack: ["Python", "Pandas", "TensorFlow", "DeepAR", "AWS SageMaker"],
      repository: "https://github.com/longboi1875/Capstone-project",
    },
    {
      slug: "sentiment",
      name: "Sentiment Analysis",
      summary: "A deployed LSTM application for real-time IMDb review classification.",
      detail:
        "Processed raw IMDb reviews into fixed-length sequences, trained a PyTorch LSTM classifier in SageMaker, and connected the deployed endpoint to a browser interface through Lambda and API Gateway.",
      highlights: [
        "Implemented HTML removal, tokenization, stemming, vocabulary generation, and sequence encoding.",
        "Wrote custom inference code for real-time sentiment predictions from a simple web application.",
      ],
      stack: ["Python", "PyTorch", "LSTM", "AWS SageMaker", "Lambda", "API Gateway"],
      repository: "https://github.com/longboi1875/Deploying-a-sentiment-analysis-model",
    },
    {
      slug: "plagiarism",
      name: "Plagiarism Detector",
      summary: "A document-similarity system for detecting potential plagiarism.",
      detail:
        "Explored algorithmic text-comparison and similarity-scoring techniques to identify overlap between documents and apply software techniques to an academic-integrity problem.",
      highlights: [
        "Transforms document comparison into measurable similarity features.",
        "Applies algorithmic and language-processing techniques to unstructured text.",
      ],
      stack: ["Python", "NLP", "Document Similarity", "Feature Engineering"],
      repository: "https://github.com/longboi1875/Plagiarism-Detection-Project",
    },
    {
      slug: "deadwave",
      name: "Deadwave Defense",
      summary: "A Java tower-defense game engineered around disciplined object-oriented design.",
      detail:
        "Built as an academic software-engineering project with an emphasis on clean architecture, documentation, rigorous automated testing, and maintainable game systems.",
      highlights: [
        "Applied object-oriented design principles throughout the gameplay architecture.",
        "Achieved more than 90% JUnit test coverage.",
      ],
      stack: ["Java", "JUnit", "Object-Oriented Design", "Game Systems"],
      repository: "https://github.com/longboi1875/DeadwaveDefense",
    },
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
        "Built a wildfire safety platform in JavaScript and Mapbox GL with an interactive fire map, browser geolocation, impact-radius visualizations, and active-fire details.",
      highlights: [
        "Pulled 10,000+ wildfire records from the NASA FIRMS API into MongoDB.",
        "Built Flask endpoints and Twilio SMS alerts for fires within a user's calculated impact radius.",
      ],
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
    { label: "languages", items: ["C/C++", "Python", "TypeScript", "JavaScript", "Java", "SQL", "HTML/CSS", "Bash/Shell"] },
    { label: "robotics & autonomy", items: ["PX4 SITL", "ROS 2", "Gazebo", "MAVLink/MAVSDK", "Nav2", "SLAM Toolbox", "LiDAR", "IMU", "Odometry"] },
    { label: "systems & communication", items: ["Linux", "asyncio", "UDP", "WebSockets", "ROS 2 Actions", "TF", "Telemetry", "OOP", "REST APIs"] },
    { label: "frameworks & data", items: ["FastAPI", "React", "Leaflet", "Node.js", "Flask", "SQLite", "PostgreSQL", "MongoDB", "Docker"] },
    { label: "testing & tools", items: ["Pytest", "Vitest", "JUnit", "Mockito", "mypy", "Ruff", "Git", "GitHub Actions", "CI/CD"] },
  ],
  education: [
    { school: "University of British Columbia", program: "BSc, Computer Science + Statistics · Dean's List", period: "Expected May 2029" },
    { school: "Udacity", program: "Machine Learning Engineer Nanodegree · TensorFlow, SQL, ETL Pipelines, MLOps", period: "Aug 2024" },
  ],
};
