export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://akshayrajhans.vercel.app";

export const IDENTITY = {
  name: "Akshay Rajhans",
  firstName: "Akshay",
  lastName: "Rajhans",
  initials: "AK",
  role: "Software Engineer",
  disciplines: ["Software Engineering", "Cybersecurity", "Full-Stack Systems"],
  location: "New Delhi, India",
  coordinates: "28.6139° N, 77.2090° E",
  email: "akshaytheflash@gmail.com",
  phone: "+91 76782 96236",
  phoneHref: "tel:+917678296236",
  github: "https://github.com/akshaytheflash",
  githubHandle: "akshaytheflash",
  leetcode: "https://leetcode.com/u/writtenriddle/",
  leetcodeHandle: "writtenriddle",
  linkedin: "https://www.linkedin.com/in/akshay-rajhans",
  linkedinHandle: "akshay-rajhans",
  resume: "/Akshay-Rajhans-Resume.pdf",
  site: SITE_URL,
};

export const HERO = {
  kicker: "New Delhi · Open to opportunities",
  statement:
    "Founder of Resumit AI. I build full-stack products, retrieval systems, and security tooling — and sweat the part after the demo.",
};

export const ABOUT = {
  heading: "I build systems that have to work.",
  paragraphs: [
    "I work on the part after the demo: the latency budget, the coverage number, the unauthorized request that no longer gets through. Full-stack development, REST APIs, retrieval-augmented search, and security tooling are the means — systems that hold up are the point.",
    "I ship measurable improvements — 85%+ API test coverage, 3× throughput under concurrent load, sub-300ms hash lookups, and hybrid retrieval across 36K+ passages. Founder of Resumit AI, built end-to-end solo: frontend, backend, LLM pipeline, DNS and deployment.",
    "Away from the keyboard I'm painting, running, or reading. The rest of my time goes to exploring AI automations and building at hackathons, with the occasional CTF scoreboard in between. The fastest way to understand a system is to build one — the second fastest is to attack one.",
  ],
  facts: [
    { label: "Currently", value: "BTech Information Technology, MSIT Delhi" },
    { label: "Previously", value: "SWE Intern, CSIR — National Physical Laboratory" },
    { label: "Building", value: "Resumit AI — founder, solo end-to-end" },
    { label: "Focus", value: "Full-stack systems · REST APIs · Security" },
    { label: "Off the clock", value: "Painting · Running · Reading" },
    { label: "Spare time", value: "AI automations · Hackathons" },
  ],
};

export type Project = {
  id: string;
  index: string;
  name: string;
  kind: string;
  date: string;
  headline: string;
  summary: string;
  detail: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  live?: string;
  source?: string;
  accent: string;
};

export const PROJECTS: Project[] = [
  {
    id: "docsearch",
    index: "01",
    name: "DocSearch",
    kind: "Hybrid Retrieval / Search Engine",
    date: "Oct 2026",
    headline: "Hybrid retrieval that moved the right answer from rank 3 to rank 1.",
    summary:
      "Documentation search that fuses semantic and keyword retrieval over 36K+ passages of official Python, FastAPI, and PostgreSQL docs — answers come back whether you ask in concepts or exact identifiers.",
    detail:
      "Dense and sparse retrieval fused with Reciprocal Rank Fusion, so conceptual queries and exact identifiers both resolve. A heading-aware ingestion pipeline measures real tokenization to stop 256-token truncation; one full-text query returning 0/8 moved the correct passage from rank 3 to rank 1 after fusion. 109 tests across 8 suites; warm queries in 350–650 ms.",
    metrics: [
      { label: "Tests", value: "109" },
      { label: "Suites", value: "8" },
      { label: "Docs", value: "36K+" },
    ],
    stack: ["TypeScript", "Next.js", "PostgreSQL", "pgvector", "MiniLM"],
    live: "https://docsearch-rose.vercel.app",
    source: "https://github.com/akshaytheflash/rag",
    accent: "#E8A33D",
  },
  {
    id: "kinetic-forge",
    index: "02",
    name: "Kinetic Forge 3D",
    kind: "Browser-Native CAD / 3D Printing",
    date: "Oct 2026",
    headline: "Watertight CAD and 3D-print toolpaths, generated entirely in your browser.",
    summary:
      "Procedural CAD and 3D-printing engine in the browser. Six generator families and 11 presets drive 50 live parameters; watertight meshes, exact geometry analysis, GLSL overhang heatmaps, and a layer-by-layer toolpath simulator.",
    detail:
      "Gielis superformula kernel emitting watertight 2-manifold shells (0 open edges); mesh analyzer computing volume, surface area, and center of mass via signed tetrahedron summation; render-on-demand WebGL with a custom GLSL heatmap for overhangs past 45°; filament/cost estimation across 5 materials and 4 printer profiles; zero-dependency STL, OBJ, and PNG export. 6,400 lines of strict TypeScript.",
    metrics: [
      { label: "Mesh defects", value: "0" },
      { label: "Live parameters", value: "50" },
      { label: "Materials", value: "5" },
    ],
    stack: ["TypeScript", "React", "Three.js", "WebGL", "GLSL"],
    live: "https://3drender-nine.vercel.app/",
    source: "https://github.com/akshaytheflash/3d-renderer",
    accent: "#E8A33D",
  },
  {
    id: "akrecon",
    index: "03",
    name: "AkRecon",
    kind: "Web Reconnaissance CLI",
    date: "Jun 2026",
    headline: "Four separate recon tools, collapsed into one Go binary.",
    summary:
      "Cross-platform Go CLI unifying directory busting, subdomain enumeration, TLS/security-header auditing, and hidden-parameter discovery in a single binary.",
    detail:
      "One binary replaces four tools in a recon workflow. Concurrent HTTP scanning engine with up to 100 parallel workers, a response-delta algorithm for high-precision hidden-parameter discovery, a 4.7K+ wordlist from SecLists, structured output built to feed straight into a pentest report, and integration with Burp Suite / OWASP ZAP workflows.",
    metrics: [
      { label: "Concurrent workers", value: "100" },
      { label: "Wordlist entries", value: "4.7K+" },
      { label: "Dependencies", value: "0" },
    ],
    stack: ["Go", "REST", "Burp Suite", "OWASP ZAP"],
    source: "https://github.com/akshaytheflash/akrecon",
    accent: "#E8A33D",
  },
  {
    id: "hashcracker",
    index: "04",
    name: "HashCracker Pro",
    kind: "Cryptography / Performance",
    date: "Nov 2025",
    headline: "65.1M-entry hash lookups in under 300ms — 1000× faster than dictionary attacks.",
    summary:
      "FastAPI hash lookup engine for MD5 and SHA-1 with in-memory caching and pre-hashed B-tree indexing over 65.1M entries.",
    detail:
      "Lookups that would take minutes of brute-force crack time resolve in under 300ms against a pre-indexed corpus — a 1000× speedup over naive dictionary attacks.",
    metrics: [
      { label: "Speedup", value: "1000×" },
      { label: "Latency", value: "<300ms" },
      { label: "Dataset", value: "65.1M" },
    ],
    stack: ["Python", "FastAPI", "Cryptography", "Hugging Face"],
    live: "https://huggingface.co/spaces/akshaytheflash/hashcracker-pro",
    accent: "#E8A33D",
  },
  {
    id: "resumit",
    index: "05",
    name: "Resumit AI",
    kind: "AI / Full-Stack Product",
    date: "2026",
    headline: "Founder. Shipped the entire product alone — frontend to DNS.",
    summary:
      "AI-powered resume analyzer that scores resumes against ATS criteria and generates section-by-section improvement feedback.",
    detail:
      "Founded and built solo across the entire surface: React front end, backend, LLM analysis pipeline, reverse proxy, domain, DNS, and production deployment.",
    metrics: [
      { label: "Role", value: "Founder" },
      { label: "Team", value: "1" },
      { label: "Live at", value: "resumit-ai.xyz" },
    ],
    stack: ["React.js", "Backend", "LLM Pipeline", "Reverse Proxy"],
    live: "https://resumit-ai.xyz",
    accent: "#E8A33D",
  },
];

export const SKILL_RINGS: { category: string; items: string[] }[] = [
  {
    category: "Languages",
    items: ["Python", "Go", "TypeScript", "C/C++", "SQL", "JavaScript", "HTML/CSS"],
  },
  {
    category: "Frameworks",
    items: ["React.js", "Next.js", "FastAPI", "Django", "DRF", "asyncio", "pytest"],
  },
  {
    category: "Cybersecurity",
    items: ["Penetration Testing", "Vulnerability Assessment", "Memory Forensics", "OWASP Top 10", "Security Scanning"],
  },
  {
    category: "Security Tools",
    items: ["Nmap", "Burp Suite", "Wireshark", "Hashcat", "OWASP ZAP", "SecLists"],
  },
  {
    category: "Developer Tools",
    items: ["Git", "Docker", "Vercel", "Google Cloud", "Linux", "DNS", "Reverse Proxy"],
  },
  {
    category: "Data & Retrieval",
    items: ["PostgreSQL", "pgvector", "BM25", "Full-Text Search", "Semantic Search", "Hugging Face"],
  },
];

export const RESEARCH = {
  heading: "Where I point my curiosity.",
  intro:
    "This is the working edge of what I build and read. Each interest below is grounded in something I've shipped, and every project I take on is a small experiment in one of these directions.",
  interests: [
    {
      title: "Retrieval-Augmented Generation",
      body: "Dense–sparse hybrid search with Reciprocal Rank Fusion over 36K+ passages in DocSearch. Next question I'm circling: reranking quality without giving up the sub-second latency budget.",
      evidence: "DocSearch · MiniLM · BM25 · RRF",
    },
    {
      title: "Applied ML Systems",
      body: "Resumit's LLM pipeline turns raw resumes into ATS-scored, section-level feedback. I care about the engineering around the model — caching, evaluation, and feedback people can actually act on.",
      evidence: "Resumit AI · LLM Pipeline",
    },
    {
      title: "Performance Cryptography",
      body: "HashCracker Pro resolves lookups across 65.1M pre-hashed entries in under 300ms via B-tree indexing and in-memory caching. Data structures beat raw compute, almost always.",
      evidence: "HashCracker Pro · B-tree · <300ms",
    },
    {
      title: "Offensive Security Tooling",
      body: "AkRecon consolidates a recon workflow into one zero-dependency Go binary. Building the attacker's toolkit is how I learn to defend the other side of it.",
      evidence: "AkRecon · CTFs · OWASP",
    },
  ],
};

export type TimelineEntry = {
  period: string;
  role: string;
  org: string;
  place: string;
  url?: string;
  current: boolean;
  points: string[];
};

export const TIMELINE: TimelineEntry[] = [
  {
    period: "2026",
    role: "Founder",
    org: "Resumit AI",
    place: "Remote",
    current: false,
    points: [
      "Founded and independently built an AI-powered resume analyzer for ATS scoring and section-level feedback.",
      "Designed the full product solo across frontend, backend, and LLM-based analysis pipeline.",
      "Owned production deployment — domain, DNS, nameservers, and reverse proxy configuration.",
    ],
  },
  {
    period: "Jun — Aug 2026",
    role: "Software Engineering Intern",
    org: "CSIR — National Physical Laboratory",
    place: "New Delhi, India",
    current: false,
    points: [
      "Migrated a monolithic UI to 12+ reusable React components, cutting average page load time by ~35%.",
      "Authored 500+ pytest unit tests, raising REST API coverage from under 10% to 85%+.",
      "Refactored synchronous Django to asyncio, achieving ~3× throughput under 200+ concurrent users.",
      "Deployed rate-limiting and IP-filtering middleware across 10+ endpoints, reducing unauthorized access attempts by 90%+.",
    ],
  },
  {
    period: "Ongoing",
    role: "Writing Cybersecurity Articles",
    org: "CyberHeaven",
    place: "cyberheaven.eu",
    url: "https://cyberheaven.eu",
    current: true,
    points: [
      "Writing practical cybersecurity articles at cyberheaven.eu.",
    ],
  },
  {
    period: "2025 — 2029",
    role: "B.Tech, Information Technology",
    org: "Maharaja Surajmal Institute of Technology",
    place: "New Delhi, India",
    current: true,
    points: [
      "Bachelor of Technology in Information Technology.",
      "Building production systems between semesters.",
    ],
  },
];

export const HONORS = [
  { id: "cluequest", title: "1st Place — ClueQuest", org: "GTBIT, Delhi", period: "CTF" },
  { id: "cognitive-chaos", title: "Finalist", org: "Cognitive Chaos Hackathon", period: "2025" },
  { id: "hack4delhi", title: "Finalist", org: "Hack4Delhi Hackathon", period: "2025" },
  { id: "delhi-ideathon", title: "Finalist", org: "Delhi Industrial Ideathon", period: "2025" },
];

export const WRITING = {
  outlet: "CyberHeaven",
  url: "https://cyberheaven.eu",
  blurb:
    "Practical cybersecurity write-ups — attack paths, tooling, and the defensive lessons that come out of them.",
};

export const STATS = [
  { value: 88, suffix: "", label: "Public repositories" },
  { value: 85, suffix: "%+", label: "API test coverage" },
  { value: 3, suffix: "×", label: "Throughput gain" },
  { value: 500, suffix: "+", label: "Unit tests authored" },
];

export const CONTACT = {
  heading: "Let's build something worth remembering.",
  body: "I'm open to software engineering, full-stack, and cybersecurity opportunities where practical systems work meets measurable impact. Reach out through any channel below.",
};
