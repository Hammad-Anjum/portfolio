export type EntryLink = {
  label: string
  href: string
}

export type CatalogEntry = {
  id: string
  title: string
  subtitle: string
  category: string
  categoryLabel: string
  year: string
  description: string
  tech: string[]
  links: EntryLink[]
  badge?: string
}

export const socials = {
  x: "https://x.com/spider_teen1",
  xHandle: "@spider_teen1",
  instagram: "https://www.instagram.com/hammad.skills/",
  instagramHandle: "@hammad.skills",
  github: "https://github.com/Hammad-Anjum",
  linkedin: "https://www.linkedin.com/in/hammad6271",
  datacamp: "https://www.datacamp.com/portfolio/hammad9",
  email: "hammad.asanjum@gmail.com",
  location: "Sydney, Australia",
  resumePath: "/Hammad-Anjum-Resume.pdf",
}

/**
 * "own experiments" -> Research Thingys & AI / ML Experiments
 */
export const experiments: CatalogEntry[] = [
  {
    id: "weight-space-replication",
    title: "Sparks of Weight-Space Programming (Replication)",
    subtitle: "Independent replication of MIT CSAIL's weight-reading & weight-editing paper",
    category: "research",
    categoryLabel: "Research Thingy",
    year: "Nov 2026",
    description:
      "Tested whether LLMs can natively read and edit neural network weights beyond a single flagship model and run — reproducing Takehi, Teoh, Zhang & Khattab (Nov 2026) with local MLX Qwen MATH-500 evaluations, failure-rate audits across runs, and MinAtar game networks written from scratch.",
    tech: ["Python", "MLX", "PyTorch", "Qwen", "MATH-500", "MinAtar"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hammad-Anjum/weight-space-replication",
      },
    ],
  },
  {
    id: "arxiv-summarizer",
    title: "ArXiv Research Summarizer",
    subtitle: "Fine-tuned Llama 7B for scientific paper distillation",
    category: "research",
    categoryLabel: "Research Thingy",
    year: "2025",
    description:
      "Fine-tuned Llama 7B on the ArXiv summarization dataset to condense long-form scientific papers into structured technical abstracts, served interactively through a Gradio interface.",
    tech: ["Python", "Llama 7B", "HuggingFace", "Transformers", "Gradio"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hammad-Anjum/arxiv-summarization",
      },
    ],
  },
  {
    id: "airline-satisfaction",
    title: "Airline Satisfaction & Model Interpretability",
    subtitle: "Benchmarking 7+ classifiers with SMOTE, LIME, and SHAP",
    category: "research",
    categoryLabel: "Research Thingy",
    year: "2024",
    description:
      "Exploratory analysis and predictive modeling across passenger service factors, pairing class-imbalance correction (SMOTE) with post-hoc explainability (LIME & SHAP) to reach a 94% F1-score.",
    tech: ["Python", "Scikit-Learn", "SHAP", "LIME", "SMOTE", "Pandas"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hammad-Anjum/Airline-Satisfaction-Analysis",
      },
    ],
  },
  {
    id: "youtube-comments-classifier",
    title: "YouTube Comments ML vs. DL Study",
    subtitle: "Head-to-head comparison of classical ML and deep learning text classifiers",
    category: "research",
    categoryLabel: "Research Thingy",
    year: "2024",
    description:
      "Extracted, preprocessed, and classified comment streams across YouTube channels, benchmarking two classical ML pipelines against two deep neural architectures.",
    tech: ["Python", "TensorFlow", "Scikit-Learn", "NLTK", "Matplotlib"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hammad-Anjum/Youtube-Comments-Classifier",
      },
    ],
  },
  {
    id: "clinical-trial-report-builder",
    title: "AI Clinical Trial Report Builder",
    subtitle: "Multi-agent clinical report synthesis over structured trial JSON",
    category: "ml-experiment",
    categoryLabel: "AI / ML Experiment",
    year: "2026",
    description:
      "Orchestrated 5+ specialized LangGraph agents backed by FAISS vector retrieval plus live PubMed and Tavily research tools to draft clinical trial reports with 85–90% accuracy.",
    tech: ["LangGraph", "FAISS", "PubMed API", "Tavily", "Streamlit", "Python"],
    links: [],
  },
  {
    id: "ai-plant-recommender",
    title: "AI Garden & Plant Recommender",
    subtitle: "Multimodal yard segmentation paired with soil and microclimate data",
    category: "ml-experiment",
    categoryLabel: "AI / ML Experiment",
    year: "2026",
    description:
      "Combined OpenAI Vision and image segmentation to detect plantable beds, shadow zones, and hardscape (~75% bounding-box precision), cross-referencing SoilGrids and local weather APIs for location-matched planting reports.",
    tech: ["LangChain", "OpenAI Vision", "Computer Vision", "SoilGrids API", "Python"],
    links: [],
  },
  {
    id: "pdf-text-rag",
    title: "PDF Text RAG",
    subtitle: "Grounded retrieval-augmented Q&A over long PDFs",
    category: "ml-experiment",
    categoryLabel: "AI / ML Experiment",
    year: "2024",
    description:
      "Chunking, embedding, and conversational retrieval setup for asking context-grounded questions directly over uploaded PDF documents.",
    tech: ["Python", "LangChain", "OpenAI", "Streamlit"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hammad-Anjum/PDF-Text-RAG",
      },
    ],
  },
  {
    id: "house-price-predictor",
    title: "House Price Prediction API",
    subtitle: "Multi-feature regression pipeline served over Flask",
    category: "ml-experiment",
    categoryLabel: "AI / ML Experiment",
    year: "2024",
    description:
      "Trained and evaluated multiple regression models across housing attributes and shipped the winning pipeline behind a lightweight Flask API and web frontend.",
    tech: ["Python", "Scikit-Learn", "Flask"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hammad-Anjum/House-Price-Prediction-Flask",
      },
      {
        label: "Live",
        href: "https://house-price-prediction-self.vercel.app",
      },
    ],
  },
]

/**
 * "my own projects" -> Personal Projects & Hackathon Stuff
 */
export const projects: CatalogEntry[] = [
  {
    id: "meanwhile",
    title: "Meanwhile",
    subtitle: "MacBook notch micro-quizzes while Claude Code or Codex works",
    category: "personal",
    categoryLabel: "Personal Project",
    year: "Oct 2026",
    description:
      "Native macOS app that slips short quiz cards into the MacBook notch (or a floating pill) whenever your coding agent is running — generating questions from code your agent just changed, repo docs, and built-in LLM/system-design decks without ever pausing the agent.",
    tech: ["Swift", "macOS", "Claude Code Hooks", "Codex Hooks", "CLI"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hammad-Anjum/meanwhile",
      },
    ],
  },
  {
    id: "loxa",
    title: "Loxa",
    subtitle: "Open-source local AI node for hardware you own",
    category: "personal",
    categoryLabel: "Personal Project",
    year: "2026",
    description:
      "Apple-Silicon-first local AI node focused on operations around local models: hardware-aware model matching, verified downloads, a supervised runtime that stays up, and a single OpenAI-compatible endpoint for every local app.",
    tech: ["Rust", "Apple Silicon", "MLX", "llama.cpp", "OpenAI API", "Apache-2.0"],
    links: [
      {
        label: "loxa.dev",
        href: "https://loxa.dev",
      },
    ],
  },
  {
    id: "ruralpass",
    title: "RuralPass",
    subtitle: "Zero-dependency rural hospital credentialling & clinical protocol ranker",
    category: "hackathon",
    categoryLabel: "Hackathon Stuff",
    badge: "MLAI Hack for Kindness · Dec 2026",
    year: "Dec 2026",
    description:
      "Compresses rural Australian hospital credentialling from 2–4 weeks of paperwork into a 15-minute AI-prepared human review, and ranks facility-specific clinical protocol PDFs by disease-match probability via Hybrid RAG (native node:sqlite FTS5 BM25 + Jev / Decisions API) with zero external npm packages.",
    tech: ["TypeScript", "node:sqlite", "FTS5 BM25", "Hybrid RAG", "Decisions API"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hammad-Anjum/mlai-hackforkindness",
      },
    ],
  },
  {
    id: "eidos",
    title: "Eidos",
    subtitle: "On-device Gemma 4 companion for autistic & ADHD adults",
    category: "hackathon",
    categoryLabel: "Hackathon Stuff",
    badge: "Gemma 4 Good Hackathon · 2026",
    year: "May 2026",
    description:
      "Privacy-first iOS companion running Gemma 4 E2B entirely on-device via MLX Swift with zero network egress after model download. Built around four AuDHD-shaped flows: voice journaling, photo-to-3-step-plan, sensory overwhelm grounding, and energy-aware task picking.",
    tech: ["Swift 6", "SwiftUI", "MLX Swift", "Gemma 4 E2B", "SwiftData", "EventKit"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hammad-Anjum/Eidos",
      },
    ],
  },
  {
    id: "homeroom",
    title: "HomeRoom",
    subtitle: "AI-powered K-12 teacher–parent communication & curriculum platform",
    category: "hackathon",
    categoryLabel: "Hackathon Stuff",
    badge: "EduX Hackathon Oceania · 2026",
    year: "Apr 2026",
    description:
      "Built for Australian K-12 schools (Cambridge × InCubed): curriculum-aligned RAG with CurricuLLM and ChromaDB, automatic multilingual parent chat, student wellbeing check-ins, and voice TTS updates.",
    tech: ["TypeScript", "Python", "FastAPI", "ChromaDB", "CurricuLLM", "React", "WebSockets"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hammad-Anjum/EduX-Hackathon-HomeRoom",
      },
    ],
  },
  {
    id: "brew",
    title: "Brew",
    subtitle: "Invite-only iOS app for event follow-ups that actually happen",
    category: "personal",
    categoryLabel: "Personal Project",
    year: "2026",
    badge: "Private TestFlight",
    description:
      "Turns people met at events into real calendar meetings: mutual QR handshake, next-morning triage, invitation-scoped chat, and bilateral meeting confirmation over a 15-person roster.",
    tech: ["Swift 6", "SwiftUI", "GRDB", "Fastify", "PostgreSQL", "Kysely", "EventKit"],
    links: [],
  },
  {
    id: "palmier-pipeline",
    title: "Palmier Agentic Video Engine",
    subtitle: "Code-driven short-form video production with Claude Code, Codex & MCP",
    category: "personal",
    categoryLabel: "Personal Project",
    year: "2026",
    description:
      "Hybrid code-and-NLE pipeline powering @hammad.skills reels: Python & FFmpeg handle word-level transcription, beat cuts, audio mastering, and ProRes 4444 alpha motion cards while Claude Code and Codex drive Palmier Pro over MCP.",
    tech: ["Python", "FFmpeg", "MCP", "Claude Code", "Codex", "ProRes 4444"],
    links: [
      {
        label: "Instagram",
        href: "https://www.instagram.com/hammad.skills/",
      },
    ],
  },
  {
    id: "flowdesk",
    title: "FlowDesk",
    subtitle: "Unified workflow & automated Drive-filing workspace for creative agencies",
    category: "personal",
    categoryLabel: "Personal Project",
    year: "Apr 2026",
    description:
      "Replaces Asana, spreadsheet trackers, and manual Drive folders with one workspace: Kanban/list/calendar views, automatic Google Drive filing by brand and month, live exportable trackers, and Postgres row-level security.",
    tech: ["Next.js 16", "TypeScript", "Supabase", "PostgreSQL RLS", "Google Drive API"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hammad-Anjum/flowdesk",
      },
    ],
  },
  {
    id: "cognify-academy",
    title: "Cognify Academy",
    subtitle: "Adaptive LLM-powered university entrance test-prep platform",
    category: "personal",
    categoryLabel: "Personal Project",
    year: "2025",
    badge: "Bachelor FYP",
    description:
      "Full-stack test-preparation platform featuring LLM-generated practice questions, adaptive difficulty loops, authentication, and student analytics dashboards.",
    tech: ["Python", "LangChain", "Flask", "Next.js", "React", "PostgreSQL"],
    links: [],
  },
  {
    id: "mealnest",
    title: "MealNest",
    subtitle: "Recipe discovery, meal planning, and auto-shopping-list app",
    category: "personal",
    categoryLabel: "Personal Project",
    year: "2025",
    description:
      "MERN web app for uploading and discovering recipes by ingredient or dietary preference, saving weekly plans, and auto-generating consolidated grocery lists.",
    tech: ["React", "Node.js", "Express", "MongoDB", "REST API"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hammad-Anjum/MealNest",
      },
    ],
  },
  {
    id: "hospital-db",
    title: "Hospital Scheduling Portal",
    subtitle: "Relational appointment booking & doctor schedule system",
    category: "personal",
    categoryLabel: "Personal Project",
    year: "2023",
    description:
      "University database systems build enabling role-gated doctor onboarding, schedule management, ratings, and open-slot patient booking on MS SQL Server.",
    tech: ["PHP", "MS SQL Server", "JavaScript", "HTML/CSS"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hammad-Anjum/database-proj",
      },
    ],
  },
]

/**
 * "learning" -> Scratch notebooks, study repos, short-form breakdowns, certifications
 */
export type LearningRepo = {
  title: string
  period: string
  description: string
  topics: string[]
  links: EntryLink[]
}

export const learningRepos: LearningRepo[] = [
  {
    title: "Learning From Scratch (Learning)",
    period: "Nov 2026 — Ongoing",
    description:
      "\"Everything im learning!\" — implementing ML foundations by hand without high-level abstractions, starting with a full reverse-mode autograd engine from scratch.",
    topics: ["Autograd", "Backpropagation", "Jupyter", "Python"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hammad-Anjum/Learning",
      },
    ],
  },
  {
    title: "Visual Paper & Systems Breakdowns",
    period: "2026 — Ongoing",
    description:
      "Distilling papers and engineering topics into tight ~45-second visual essays — covering weight-space programming, inference engineering, looped transformers, Kimi / Baseten, Unsloth decision models, and agentic coding workflows.",
    topics: ["Inference Engineering", "Paper Breakdowns", "Agentic Dev"],
    links: [
      {
        label: "X (@spider_teen1)",
        href: "https://x.com/spider_teen1",
      },
      {
        label: "Instagram (@hammad.skills)",
        href: "https://www.instagram.com/hammad.skills/",
      },
    ],
  },
  {
    title: "LangChain Academy — Agents & LangGraph",
    period: "Mar 2026",
    description:
      "Notes and agent architectures around tool calling, human-in-the-loop checkpointing, and a Tavily-backed pantry-to-recipe planner running DeepSeek-R1 over LangGraph.",
    topics: ["LangGraph", "LangChain", "DeepSeek-R1", "Tavily"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hammad-Anjum/lca-langchain",
      },
    ],
  },
  {
    title: "DataCamp Applied Projects & Practical Exams",
    period: "2023 — 2026",
    description:
      "Collection of end-to-end applied notebooks and timed certification capstones spanning MLOps, LLM deployment, statistical testing, and exploratory data analysis.",
    topics: ["PyTorch", "TensorFlow", "HuggingFace", "Ollama", "SQL", "Scikit-Learn"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hammad-Anjum/DataCamp-projects",
      },
      {
        label: "DataCamp Profile",
        href: "https://www.datacamp.com/portfolio/hammad9",
      },
    ],
  },
  {
    title: "freeCodeCamp — Machine Learning with TensorFlow",
    period: "Feb 2024",
    description:
      "Five certification builds across convolutional vision, NLP sentiment/text generation, linear/boosted estimators, and Q-learning reinforcement agents.",
    topics: ["TensorFlow", "PyTorch", "Neural Networks", "RL"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hammad-Anjum/FreeCodeCamp-MLwithTensorflow",
      },
    ],
  },
  {
    title: "CodSoft Data Science Track",
    period: "Nov 2023",
    description:
      "Early applied ML notebooks covering imbalanced credit-card fraud detection, Titanic survival feature engineering, and sales regression.",
    topics: ["Python", "Scikit-Learn", "Pandas", "Seaborn"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Hammad-Anjum/codsoft",
      },
    ],
  },
]

export type CertificationItem = {
  title: string
  issuer: string
  date: string
  href: string
}

export const certifications: CertificationItem[] = [
  {
    title: "AI Engineer for Data Scientists",
    issuer: "DataCamp Certification",
    date: "Jul 2025 — Jul 2027",
    href: "https://www.datacamp.com/certificate/AEDS0014706321482",
  },
  {
    title: "AWS AI/ML Scholar — Introducing Generative AI with AWS",
    issuer: "Udacity × AWS",
    date: "2025",
    href: "https://www.udacity.com/certificate/e/018e3e5c-4148-11f0-930d-9b64663606bf",
  },
  {
    title: "Professional Data Scientist",
    issuer: "DataCamp Certification",
    date: "Jul 2024",
    href: "https://www.datacamp.com/certificate/DS0027319922812",
  },
  {
    title: "Data Analyst with Power BI (50+ hr Career Track)",
    issuer: "DataCamp",
    date: "2024",
    href: "https://www.datacamp.com/completed/statement-of-accomplishment/track/86ebddbd98be7c91ac20848a6f8a710ac6da9962",
  },
  {
    title: "Machine Learning with Python",
    issuer: "freeCodeCamp",
    date: "Feb 2024",
    href: "https://www.freecodecamp.org/certification/fcc9901a92f-fcb8-444a-ac45-ac74c0e2b12c/machine-learning-with-python-v7",
  },
  {
    title: "Associate Data Analyst",
    issuer: "DataCamp Certification",
    date: "Oct 2023",
    href: "https://www.datacamp.com/certificate/DAA0016430756652",
  },
]

/**
 * "running tons of events and things" -> Community leadership & recent Sydney events
 */
export type CommunityRole = {
  role: string
  org: string
  period: string
  location: string
  description: string
}

export const communityRoles: CommunityRole[] = [
  {
    role: "Event Director",
    org: "GDG UTS (Google Developer Groups)",
    period: "Nov 2026 — Present",
    location: "Sydney, Australia",
    description:
      "Leading event programming, technical workshops, and builder nights for the developer and AI student community at the University of Technology Sydney.",
  },
  {
    role: "Host & Volunteer",
    org: "Codex Community Sydney",
    period: "Sep 2026 — Present",
    location: "Sydney, Australia",
    description:
      "Hosting local developer sessions, hack nights, and social meetups around coding agents, AI tooling, and shipping real software in Sydney.",
  },
]

export type EventHighlight = {
  title: string
  role: string
  date: string
  location: string
  partners: string
  description: string
  links: EntryLink[]
}

export const eventHighlights: EventHighlight[] = [
  {
    title: "NeurIPS Unplugged · Board Games & New Friends",
    role: "Host & Organizer",
    date: "Sun, 6 Dec 2026",
    location: "Haymarket, Sydney",
    partners: "Sponsored by OpenAI (Codex) & Studio · Community Partner: Sip & Scale (@sipnscaleaus)",
    description:
      "\"Who needs conferences when you can do game nights?\" Hosted an unofficial NeurIPS 2026 Sydney kick-off evening bringing visiting ML researchers, founders, and local engineers together over a mountain of board games instead of slide decks.",
    links: [
      {
        label: "Recap on X",
        href: "https://x.com/spider_teen1",
      },
      {
        label: "Recap on IG",
        href: "https://www.instagram.com/hammad.skills/",
      },
    ],
  },
  {
    title: "Alloy × OpenAI Physical AI Hackathon",
    role: "Event Crew / Community",
    date: "Sat, 5 Dec 2026",
    location: "Stone & Chalk, Sydney CBD",
    partners: "Alloy Robotics × OpenAI · Sponsored by Cloudflare & Antioch",
    description:
      "Part of Australia's largest physical AI hackathon — 150 builders across ~20 teams spending a full-day sprint building robotics data pipelines, simulation loops, and reliability tooling for A$100k+ in compute and API credits.",
    links: [],
  },
]

/**
 * "my previous work is here" -> Work experience, education, and stack from latest resume
 */
export type WorkItem = {
  role: string
  company: string
  mode: string
  period: string
  bullets: string[]
  stack: string[]
}

export const workExperience: WorkItem[] = [
  {
    role: "AI Engineer",
    company: "Rocket Studios",
    mode: "Remote · Sydney, Australia",
    period: "Jun 2026 — Jul 2026",
    bullets: [
      "Engineered 5+ AI features into Rocket Studios' internal platform across market research, discovery, and campaign creation workflows.",
      "Built out multi-tenant Row-Level Security (RLS) policies on Supabase alongside Lovable product tooling.",
      "Audited and removed 50% of redundant code and dead functions across the codebase.",
    ],
    stack: ["TypeScript", "Supabase", "PostgreSQL RLS", "LLMs", "Lovable"],
  },
  {
    role: "AI/ML Associate",
    company: "Nexpred Solutions",
    mode: "Hybrid · Lahore, Pakistan",
    period: "Sep 2025 — Dec 2025",
    bullets: [
      "Pioneered and deployed 5+ production RAG systems with LangChain and vector databases (FAISS, Pinecone, ChromaDB), lifting retrieval and generation quality by 73%.",
      "Built multimodal Computer Vision + NLP applications with OpenAI and external APIs delivering contextual recommendations at 85–95% model accuracy.",
      "Automated internal data-processing and lead-generation pipelines, cutting manual workload by 86%.",
    ],
    stack: [
      "Python",
      "LangChain",
      "FAISS",
      "Pinecone",
      "ChromaDB",
      "OpenAI",
      "Computer Vision",
      "Docker",
      "AWS",
    ],
  },
  {
    role: "RPA Developer",
    company: "Sybros Tech",
    mode: "Onsite · Lahore, Pakistan",
    period: "Oct 2024 — Mar 2025",
    bullets: [
      "Crafted 10+ end-to-end automation workflows to streamline business operations, reducing hands-on manual work by 90%.",
      "Standardized scripts and sync pipelines across HubSpot, Zoho, and Airtable CRMs.",
      "Modeled KPI tracking dashboards in Power BI and Tableau for automation pipelines, reducing reporting time wastage by 70–80%.",
    ],
    stack: ["Python", "n8n", "UiPath", "Selenium", "Power Automate", "HubSpot", "Zoho", "Airtable", "Power BI", "Tableau"],
  },
]

export type EducationItem = {
  degree: string
  school: string
  location: string
  period: string
  note?: string
}

export const education: EducationItem[] = [
  {
    degree: "Master of Artificial Intelligence",
    school: "University of Technology Sydney (UTS)",
    location: "Sydney, Australia",
    period: "Feb 2026 — Present",
  },
  {
    degree: "Bachelor of Science in Data Science",
    school: "FAST-NUCES",
    location: "Lahore, Pakistan",
    period: "2021 — 2025",
  },
]

export const toolbox: { label: string; items: string[] }[] = [
  {
    label: "AI & ML",
    items: [
      "PyTorch",
      "MLX",
      "TensorFlow",
      "HuggingFace",
      "Transformers",
      "LangChain",
      "LangGraph",
      "OpenAI",
      "OpenCV",
      "Scikit-Learn",
      "FAISS / ChromaDB / Pinecone",
    ],
  },
  {
    label: "Languages",
    items: ["Python", "TypeScript", "Swift", "Rust", "SQL", "R"],
  },
  {
    label: "Product & Infra",
    items: [
      "Next.js",
      "React",
      "SwiftUI",
      "FastAPI",
      "Fastify",
      "Supabase",
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "AWS",
      "GCP",
    ],
  },
  {
    label: "Automation & BI",
    items: [
      "n8n",
      "UiPath",
      "Power Automate",
      "ElevenLabs",
      "HubSpot / Zoho / Airtable",
      "Power BI",
      "Tableau",
    ],
  },
]
