export const profile = {
  name: "Shrishti Srivastava",
  pronouns: "She/Her",
  title: "Software Engineer @ TCS · Cornell Tech · BITS Pilani",
  location: "Charlotte, North Carolina, United States",
  email: "shrishtisrivastavas.s@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/shrishti-s-srivastava",
    portfolio: "https://shrishti-portfolio-one.vercel.app/",
  },
  summary: [
    "I'm a Software Engineer with 3+ years of experience building enterprise and AI-enabled applications across the US, Middle East, and Asia.",
    "At TCS, I work on Honeywell’s global B2B e-commerce platform (SAP Commerce/Hybris, Java, Spring), owning cart, checkout, and quote workflows with complex multi-business-unit pricing logic.",
    "Outside of client work, I build AI agents — especially agentic workflows with guardrails (e.g., deterministic risk gates around LLM decisions).",
  ],
  coreStack: [
    "Java",
    "Spring Boot",
    "SAP Commerce (Hybris)",
    "Python",
    "Google ADK",
    "MCP",
    "RAG",
    "ChromaDB",
    "Gemini",
    "GCP",
    "Docker",
    "React/Next.js",
  ],
  highlights: [
    { label: "Experience", value: "3+ years" },
    { label: "Focus", value: "Enterprise + Agents" },
    { label: "Regions", value: "US · Middle East · Asia" },
  ],
  experience: [
    {
      company: "Tata Consultancy Services (TCS)",
      role: "System Engineer",
      location: "Charlotte, NC",
      dates: "Aug 2023 — Present",
      bullets: [
        "Developed and enhanced modules across the full order lifecycle on Honeywell’s global B2B e-commerce platform (SAP Commerce/Hybris, Java, Spring).",
        "Delivered full-stack features across backend services and storefront UI; partnered directly with client stakeholders for requirements and production issue resolution.",
        "Built automation and testing utilities for monitoring and data validation, contributing to a 22% reduction in post-release defects.",
        "Automated CI/CD pipelines using Opsera and Git, increasing deployment frequency and reducing manual release effort.",
      ],
      tech: [
        "SAP Commerce (Hybris)",
        "Java",
        "Spring MVC",
        "Spring Boot",
        "CI/CD",
        "Opsera",
        "Git",
      ],
    },
    {
      company: "Hot Takes Social, inc.",
      role: "Technical Co‑founder",
      location: "New York, NY",
      dates: "Jan 2023 — Aug 2023",
      bullets: [
        "Co-founded a social audio startup encouraging young adults to explore their city; built the core app in Flutter and Firebase (auth, real-time database, cloud storage).",
        "Integrated an AI sentiment analysis pipeline over user feedback, increasing engagement by 20%.",
      ],
      tech: ["Flutter", "Dart", "Firebase", "NLP"],
    },
    {
      company: "PwC Middle East",
      role: "Software Engineering Intern",
      location: "Dubai, UAE",
      dates: "Jan 2022 — Jul 2022",
      bullets: [
        "Built an MVP in Microsoft PowerApps to streamline car purchases in the UAE, improving efficiency by 25%.",
        "Created Power BI dashboards for client acquisition pitches and used Salesforce for requirements and functional testing.",
      ],
      tech: ["PowerApps", "Power BI", "Salesforce"],
    },
    {
      company: "EY",
      role: "Intern",
      location: "Gurugram, India",
      dates: "Jun 2021 — Aug 2021",
      bullets: [
        "Built a Python finance chatbot on RASA integrated with SQL Server, reaching 97% response accuracy through NLP intent and entity modeling.",
      ],
      tech: ["Python", "Rasa", "SQL Server", "NLP"],
    },
    {
      company: "PolicyBazaar.com",
      role: "Software Engineering Intern",
      location: "Gurugram, India",
      dates: "Jun 2020 — Aug 2020",
      bullets: [
        "Developed an incentive system for managers to file employee performance using ASP.NET Core, C#, SQL Server, and a React/Node stack.",
      ],
      tech: ["ASP.NET Core", "C#", "SQL Server", "React", "Node.js"],
    },
    {
      company: "Mettl (Induslynk Training Services)",
      role: "Intern (Technology)",
      location: "Gurugram, India",
      dates: "Apr 2018 — May 2018",
      bullets: [
        "Created an interface using HTML, CSS, and JavaScript and provided inputs on website design.",
      ],
      tech: ["HTML", "CSS", "JavaScript"],
    },
  ],
  projects: [
    {
      name: "The Bullish Bots · Autonomous Options Trading Agent",
      when: "Sep 2026",
      description:
        "Built an autonomous options trading agent for the Alpaca AI Trading Agents Hackathon. It scans 30+ tickers, uses Gemini to form trade theses, checks each against deterministic risk gates (position caps, cash reserve), and executes paper trades via the Alpaca MCP Server.",
      highlights: [
        "Deployed on GCP Cloud Run with a live dashboard + decision audit log.",
        "Automated exits for take-profit, stop-loss, and expiry risk management.",
      ],
      stack: ["Python", "Google ADK", "Gemini", "Alpaca MCP", "GCP Cloud Run"],
    },
    {
      name: "RAG E‑Commerce Product Search",
      when: "Apr 2026 — May 2026",
      description:
        "Semantic search engine over a B2B product catalog using retrieval‑augmented generation. Embedded products with sentence-transformers and stored vectors in ChromaDB; tuned document construction to improve relevance.",
      highlights: [
        "Improved average top‑1 cosine similarity from 0.61 to 0.71.",
        "Runs as a Python CLI with natural-language queries.",
      ],
      stack: [
        "Python",
        "ChromaDB",
        "sentence-transformers",
        "RAG",
        "Embeddings",
      ],
    },
  ],
  education: [
    {
      school: "Cornell University",
      degree: "MEng, Computer Science",
      dates: "2022 — 2023",
      notes: [
        "Relevant coursework: Building Startup Systems, Applied ML, Product Management, HCI & Design, VR/AR, Deep Learning.",
      ],
    },
    {
      school: "BITS Pilani, Dubai",
      degree: "B.E., Computer Engineering (Minor: Data Science)",
      dates: "2018 — 2022",
      notes: [
        "Activities: ACM‑W Webmaster, Conversational AI Team Lead.",
      ],
    },
  ],
  certifications: [
    "Build Your Own GPTs (LinkedIn, May 2025)",
    "Practical GitHub Copilot (LinkedIn, Mar 2025)",
    "Introduction to Virtual Reality",
    "Launching into Machine Learning",
    "How Google Does Machine Learning",
  ],
  volunteering: [
    {
      role: "Webmaster",
      org: "ACM‑W at BITS Pilani, Dubai",
      dates: "Jul 2021 — Jun 2022",
      summary:
        "Led initiatives to encourage women to take up tech by organizing tech-related events as a Webmaster.",
    },
    {
      role: "Volunteer",
      org: "Nanhi Kali",
      dates: "Jul 2018 — Aug 2018",
      summary: "Supported social services volunteering initiatives.",
    },
  ],
  awards: [
    "Runner‑Up · Global Entrepreneurship Hackathon 2021",
    "Finalist · Dihad Hackathon",
  ],
  topSkills: [
    "AI Agents",
    "Large Language Models (LLM)",
    "Enterprise Software",
    "Retrieval‑Augmented Generation (RAG)",
    "Java",
  ],
} as const;

