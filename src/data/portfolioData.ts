export type ProjectCategory = 'All' | 'AI & Multi-Agent' | 'Full-Stack & Systems' | 'Security & Research';

export type ProjectVisualType =
  | 'placement-ai'
  | 'nexashield'
  | 'ai-cfo'
  | 'seo-pipeline'
  | 'enterprise-pos'
  | 'dfir-forensics';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  role: string;
  client: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
  stack: string[];
  visualType: ProjectVisualType;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: 'workflow' | 'code' | 'eye' | 'shield';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PROFILE = {
  name: 'Muhammad Faisal Kamran',
  shortName: 'Faisal Kamran',
  monogram: 'MFK',
  role: 'AI Automation & Full-Stack Developer',
  tagline: 'Building production AI systems & software that actually ships.',
  location: 'Faisalabad, Pakistan',
  timezone: 'Asia/Karachi',
  email: 'mfaisalkamran709@gmail.com',
  phone: '+92 324 7758001',
  phoneHref: 'tel:+923247758001',
  portfolioUrl: 'https://mfaisalkamran.vercel.app',
  githubUrl: 'https://github.com/MFK867',
  linkedinUrl: 'https://www.linkedin.com/in/faisal-kamran-332671374',
  cvPath: '/Muhammad_Faisal_Kamran_CV.pdf',
  portraitPath: '/assets/profile.png',
  availability: 'Available for AI & Full-Stack Roles',
  summary:
    'BS Artificial Intelligence scholar (CGPA 3.53) & 28th IEEE INMIC 2026 Corresponding Author. I architect multi-agent N8N workflows, production FastAPI/Laravel AI microservices, and high-throughput React & NestJS platforms.',
  languages: ['English', 'Urdu'],
  interests: ['Sports', 'Gaming'],
};

export const HERO_METRICS = [
  {
    value: '300 VU',
    label: '1,245 POS txns · 100% pass (k6)',
  },
  {
    value: '95%',
    label: 'AI Chatbot accuracy · 60% fewer tickets',
  },
  {
    value: 'IEEE ’26',
    label: 'Accepted INMIC Corresponding Author',
  },
  {
    value: '3.53',
    label: 'BS Artificial Intelligence CGPA · TUF',
  },
];

export const STACK_MARQUEE = [
  'OpenAI o3',
  'N8N Multi-Agent',
  'LangChain',
  'FastAPI',
  'React 19',
  'TypeScript',
  'NestJS',
  'Laravel 12',
  'Electron',
  'MediaPipe',
  'OpenCV',
  'Groq AI',
  'Ollama',
  'PostgreSQL',
  'Supabase',
  'Playwright',
  'Grafana k6',
  'Volatility 3',
  'Ghidra',
  'Vercel',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'placement-bureau-ai',
    number: '01',
    title: 'Placement Bureau AI Suite',
    subtitle: 'Production FastAPI + Computer Vision Microservices for TUF',
    category: 'AI & Multi-Agent',
    year: '2026',
    role: 'AI & Backend Engineer',
    client: 'The University of Faisalabad (pb.tuf.edu.pk)',
    summary:
      'Production dual-API intelligence layer powering The University of Faisalabad’s official student placement portal—combining LLM resume narrative synthesis with an automated 9-point computer-vision portrait validation pipeline.',
    challenge:
      'Thousands of graduating students submitted inconsistent CV summaries and non-compliant portraits (bad lighting, off-angle head poses, cluttered backgrounds), slowing down campus recruitment.',
    solution:
      'Deployed two decoupled FastAPI services behind Laravel 12 on pb.tuf.edu.pk: a multi-model Groq/Ollama summary engine with zero-downtime local fallback and a MediaPipe + OpenCV + rembg u2net portrait verifier.',
    metrics: [
      { label: 'CV Photo Checks', value: '9-Point CV' },
      { label: 'Career Tracks', value: '6 × 10 Styles' },
      { label: 'Inference Fallback', value: 'Groq → Ollama' },
    ],
    highlights: [
      'CV "About Me" Generator API using Groq (qwen/qwen3.8-27b, gpt-oss-20b/120b) with local Ollama (llama3.2:3b) fallback for 60–70 word tailored summaries.',
      'CV Photo Validator API executing 9-point validation: MediaPipe Face Mesh, OpenCV 3D head-pose estimation, blur/lighting thresholds, and rembg u2net background removal.',
      'Integrated seamlessly into Laravel 12 CvApiService in live university production at pb.tuf.edu.pk.',
    ],
    stack: ['Laravel 12', 'FastAPI', 'Groq AI', 'Ollama', 'MediaPipe', 'OpenCV', 'rembg'],
    visualType: 'placement-ai',
    liveUrl: 'https://pb.tuf.edu.pk',
    githubUrl: 'https://github.com/MFK867/CV-Image-Checker',
    featured: true,
  },
  {
    id: 'nexashield-browser',
    number: '02',
    title: 'NexaShield Anti-Detect Browser',
    subtitle: 'Local-First Privacy Chromium Browser & CDP Automation Engine (FYP)',
    category: 'Full-Stack & Systems',
    year: '2026',
    role: 'Lead Architect (Final Year Project)',
    client: 'BS AI Capstone — TUF',
    summary:
      'Desktop Chromium browser engineered with Electron, TypeScript, and React 18 delivering deterministic hardware fingerprint spoofing, isolated profile sandboxes, live GeoIP proxy binding, and an encrypted local vault.',
    challenge:
      'Commercial anti-detect browsers rely on opaque cloud subscriptions, lack deterministic cross-probe consistency, and expose sensitive session credentials to remote servers.',
    solution:
      'Architected a local-first Electron multi-process runtime with per-profile disk sandboxing, PRNG-seeded Canvas/WebGL/Audio/Font-Guard/Client-Hints spoofing, AES-256-GCM vaulting, and a local REST + CDP server (:9320).',
    metrics: [
      { label: 'Vault Cipher', value: 'AES-256-GCM' },
      { label: 'Tracker Rules', value: '70+ EasyList' },
      { label: 'Verification', value: 'Epics A–H' },
    ],
    highlights: [
      'Deterministic Canvas, WebGL, AudioContext, Client-Hints, and Font-Guard emulation validated against cross-OS hardware consistency matrices.',
      'Live GeoIP SOCKS5/HTTP proxy manager with automatic timezone/locale alignment and WebRTC leak prevention.',
      'AES-256-GCM credential vault (100,000 PBKDF2 iterations) + local REST & Chrome DevTools Protocol server (:9320) compatible with Playwright.',
    ],
    stack: ['Electron', 'TypeScript', 'React 18', 'Playwright', 'SQLite', 'CDP', 'AES-256-GCM'],
    visualType: 'nexashield',
    githubUrl: 'https://github.com/MFK867',
    featured: true,
  },
  {
    id: 'autonomous-ai-cfo',
    number: '03',
    title: 'Autonomous AI CFO Multi-Agent System',
    subtitle: '16-Node Hierarchical Financial Operations Architecture',
    category: 'AI & Multi-Agent',
    year: '2026',
    role: 'AI Automation Architect',
    client: 'Enterprise Finance Automation Showcase',
    summary:
      'Hierarchical N8N & LangChain multi-agent system where an apex OpenAI o3 CFO agent orchestrates six specialized sub-agents to deliver executive-ready P&L, DCF/IRR valuation, and audit reports on demand.',
    challenge:
      'Single-prompt LLM assistants hallucinate complex financial computations and fail to separate accounting, treasury, risk modeling, and compliance reasoning.',
    solution:
      'Engineered a 16-node hierarchical N8N workflow pairing an OpenAI o3 orchestrator (toolThink) with 6 focused GPT-4.1-mini specialist agents: Planning, Accounting, Treasury, Analysis, Investment/Risk, and Audit.',
    metrics: [
      { label: 'Workflow Graph', value: '16 Nodes' },
      { label: 'Specialist Agents', value: '6 Sub-Agents' },
      { label: 'Apex Reasoning', value: 'OpenAI o3' },
    ],
    highlights: [
      'Apex OpenAI o3 CFO orchestrator delegates multi-domain executive questions across 6 specialized financial sub-agents via structured tool-calling.',
      'Generates conversational P&L breakdowns, cash runway forecasts, DCF/IRR analyses, and internal audit/compliance summaries.',
      'Modular N8N architecture designed for plug-and-play ERP, accounting ledger, and executive Slack/chat delivery.',
    ],
    stack: ['N8N', 'LangChain', 'OpenAI o3', 'GPT-4.1-mini', 'Multi-Agent', 'Tool Calling'],
    visualType: 'ai-cfo',
    githubUrl: 'https://github.com/MFK867/N8N',
    featured: true,
  },
  {
    id: 'seo-keyword-pipeline',
    number: '04',
    title: 'AI SEO Keyword & Content Intelligence',
    subtitle: 'Autonomous Competitor Scraping & Dual-Agent Airtable Pipeline',
    category: 'AI & Multi-Agent',
    year: '2026',
    role: 'Automation Engineer',
    client: 'Digital Marketing Intelligence Pipeline',
    summary:
      '12-node N8N intelligence pipeline triggered by a clean web form that scrapes competitor pages, sanitizes DOM noise in JavaScript, and dispatches dual GPT-4o-mini agents to populate Airtable with 90 intent-ranked keywords.',
    challenge:
      'Manual competitor keyword research and topic clustering across client URLs takes hours per domain and produces inconsistent search-intent taxonomies.',
    solution:
      'Built an end-to-end N8N form-driven scraper with custom JavaScript HTML/script stripping feeding two parallel GPT-4o-mini LangChain agents for semantic hierarchy extraction and 90-keyword intent ranking directly into Airtable.',
    metrics: [
      { label: 'Output / URL', value: '90 Keywords' },
      { label: 'Workflow Size', value: '12 Nodes' },
      { label: 'LLM Pipeline', value: 'Dual GPT-4o' },
    ],
    highlights: [
      'Fetches live competitor HTML via web form trigger and strips scripts, CSS, and structural DOM noise in custom JavaScript nodes.',
      'Dual GPT-4o-mini LangChain agents independently synthesize semantic topic hierarchies and intent-ranked keyword clusters.',
      'Automatically writes normalized, actionable keyword intelligence records directly into structured Airtable bases.',
    ],
    stack: ['N8N', 'GPT-4o-mini', 'LangChain', 'JavaScript', 'Airtable', 'Web Scraping'],
    visualType: 'seo-pipeline',
    githubUrl: 'https://github.com/MFK867/N8N',
    featured: true,
  },
  {
    id: 'enterprise-pos-suite',
    number: '05',
    title: '29-Module Multi-Tenant Enterprise POS',
    subtitle: 'Fiscal State Machines, AI Query/Fraud Modules & 300-VU Load Testing',
    category: 'Full-Stack & Systems',
    year: '2026',
    role: 'AI Developer Intern',
    client: 'Almaec (On-site)',
    summary:
      'Core engineering contributions to a 29-module multi-tenant Enterprise POS platform (NestJS, React, PostgreSQL/SQLite WAL), validated with 100% Playwright UI QA and 300-concurrent-user Grafana k6 load benchmarks.',
    challenge:
      'Multi-tenant retail POS platforms require airtight Pakistani FBR/PRAL fiscal compliance state machines, anomaly detection, and guaranteed throughput under peak checkout bursts.',
    solution:
      'Designed AI query & fraud detection modules alongside Jest-verified FBR/PRAL fiscal state machines, executed full Playwright E2E coverage, and load-tested 1,245 transactions across 300 virtual users at 100% success.',
    metrics: [
      { label: 'Load Benchmark', value: '300 VUs · 100%' },
      { label: 'Transactions', value: '1,245 Passed' },
      { label: 'Platform Scale', value: '29 Modules' },
    ],
    highlights: [
      'Designed AI natural-language query & fraud detection modules plus FBR/PRAL fiscal state machines backed by Jest unit tests.',
      'Achieved 100% Playwright UI QA pass rate and verified 1,245 concurrent transactions across 300 VUs in Grafana k6 with zero failures.',
      'Delivered React 19 + Vite + Supabase corporate sites (Almaec, Alliance Media, Uresoft), a custom WordPress React theme, and Vercel serverless email APIs.',
    ],
    stack: ['NestJS', 'TypeScript', 'React 19', 'PostgreSQL', 'SQLite WAL', 'Playwright', 'Grafana k6', 'Jest'],
    visualType: 'enterprise-pos',
  },
  {
    id: 'zeroday-dfir-suite',
    number: '06',
    title: 'DFIR & Malware Forensics Investigations',
    subtitle: 'Six End-to-End Incident Response Cases — Memory, Disk, Mobile & PCAP',
    category: 'Security & Research',
    year: '2026',
    role: 'Digital Forensics Intern (Dept. 06)',
    client: 'ZeroDay Reapers (× TheXSSRat)',
    summary:
      'Executed six full-lifecycle digital forensics and incident response (DFIR) investigations covering Stuxnet volatile memory forensics, static/dynamic malware reversing, super-timelines, mobile artifacts, and network PCAP carving.',
    challenge:
      'Modern intrusions leave fragmented evidence across RAM, NTFS/disk hives, Android partitions, and encrypted/raw network captures requiring disciplined chain-of-custody reconstruction.',
    solution:
      'Combined Volatility 3 & YARA memory hunting, Ghidra/x64dbg reverse engineering, Autopsy/Plaso/ALEAPP artifact triage, and Wireshark/Zeek PCAP carving into publication-grade incident reports.',
    metrics: [
      { label: 'Investigations', value: '6 End-to-End' },
      { label: 'Memory Sample', value: 'stuxnet.vmem' },
      { label: 'Domains', value: 'RAM·Disk·Net' },
    ],
    highlights: [
      'Volatile memory analysis on stuxnet.vmem using Volatility 3 plugins and custom YARA detection signatures.',
      'Static & dynamic malware reverse engineering using Ghidra decompilation and x64dbg runtime debugging.',
      'Disk super-timeline reconstruction (Autopsy, Plaso), Android mobile artifact extraction (ALEAPP), and PCAP credential/file carving (Wireshark, Zeek).',
    ],
    stack: ['Volatility 3', 'YARA', 'Ghidra', 'x64dbg', 'Autopsy', 'Plaso', 'ALEAPP', 'Wireshark', 'Zeek'],
    visualType: 'dfir-forensics',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Multi-Agent AI & N8N Automation',
    description:
      'Hierarchical LLM workflows that replace brittle manual operations with reliable, tool-calling agent pipelines.',
    deliverables: [
      'OpenAI o3 / GPT-4.1 / Groq orchestration',
      '12–20+ node N8N & LangChain pipelines',
      'Web scraping, Airtable, CRM & ERP sync',
    ],
    icon: 'workflow',
  },
  {
    number: '02',
    title: 'Full-Stack Web & API Engineering',
    description:
      'Fast, maintainable production web platforms and microservices engineered from database schema to polished UI.',
    deliverables: [
      'React 19, TypeScript, Vite & Tailwind CSS',
      'FastAPI, NestJS, Laravel 12 & PostgreSQL',
      'Supabase, WordPress React themes & Vercel APIs',
    ],
    icon: 'code',
  },
  {
    number: '03',
    title: 'Computer Vision & Applied AI',
    description:
      'Production vision and NLP systems that run cleanly under real-world traffic with deterministic fallbacks.',
    deliverables: [
      'MediaPipe Face Mesh & OpenCV pipelines',
      'Voice-enabled LLM chatbots & AI matchers',
      'Hybrid cloud (Groq) + local (Ollama) inference',
    ],
    icon: 'eye',
  },
  {
    number: '04',
    title: 'QA Load Testing & Security Systems',
    description:
      'Verifying system resilience before launch through automated browser QA, stress benchmarking, and forensic rigor.',
    deliverables: [
      'Playwright E2E suites & Jest state verification',
      'Grafana k6 high-concurrency load benchmarks',
      'Anti-detect browsers & DFIR artifact analysis',
    ],
    icon: 'shield',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'zeroday',
    company: 'ZeroDay Reapers (× TheXSSRat)',
    role: 'Digital Forensics Intern — Dept. 06 (Cohort 1)',
    period: 'Sep 2026 – Oct 2026',
    location: 'Remote',
    type: 'DFIR & Security',
    summary:
      'Conducted six end-to-end digital forensics and incident response investigations spanning memory, malware, disk, mobile, and network telemetry.',
    achievements: [
      'Analyzed volatile memory dumps (stuxnet.vmem) with Volatility 3 and authored YARA rules for payload identification.',
      'Performed static and dynamic malware reverse engineering in Ghidra and x64dbg alongside Autopsy, Plaso, and ALEAPP artifact triage.',
      'Reconstructed network exfiltration channels via PCAP carving and protocol analysis in Wireshark and Zeek.',
    ],
    stack: ['Volatility 3', 'YARA', 'Ghidra', 'x64dbg', 'Autopsy', 'Plaso', 'Wireshark', 'Zeek'],
  },
  {
    id: 'almaec',
    company: 'Almaec',
    role: 'AI Developer Intern',
    period: 'Jun 2026 – Sep 2026',
    location: 'Faisalabad, Pakistan (On-site)',
    type: 'Enterprise AI & Full-Stack',
    summary:
      'Engineered AI modules, fiscal state machines, QA benchmarks, and production corporate web applications across Almaec’s software portfolio.',
    achievements: [
      'Contributed to a 29-module multi-tenant Enterprise POS Platform (NestJS, TypeScript, React, SQLite WAL, PostgreSQL), designing AI query/fraud modules and Jest-tested FBR/PRAL fiscal state machines.',
      'Executed Playwright UI QA (100% pass rate) and Grafana k6 load tests sustaining 1,245 transactions at 100% success across 300 concurrent users.',
      'Built and deployed React 19 + Vite + Supabase corporate sites (Almaec, Alliance Media, Uresoft), a custom WordPress React theme, and Vercel serverless email/newsletter APIs.',
    ],
    stack: ['NestJS', 'TypeScript', 'React 19', 'PostgreSQL', 'Supabase', 'Playwright', 'Grafana k6', 'Jest'],
  },
  {
    id: 'nextech',
    company: 'Nextech (Nextech Skills)',
    role: 'Web Development Intern',
    period: 'Jul 2025 – Sep 2025',
    location: 'Faisalabad, Pakistan',
    type: 'Web & Applied AI',
    summary:
      'Delivered AI admission assistants, student portals, and desktop billing automation serving 500+ students.',
    achievements: [
      'Engineered an AI Support Chatbot (JavaScript, LLM API with voice input) handling admission FAQs at 95% query accuracy and cutting support tickets by 60%.',
      'Built a Python/Streamlit/SQLite Job Seeker & Recruiter AI Matcher for automated candidate-role screening.',
      'Shipped responsive Matric, Intermediate, and Technical Education portals with PHP admission workflows and a Python/Tkinter/ReportLab Fee Challan desktop app automating billing for 500+ students.',
    ],
    stack: ['JavaScript', 'LLM API', 'Python', 'Streamlit', 'PHP', 'SQLite', 'Tkinter', 'ReportLab'],
  },
];

export const EDUCATION = {
  institution: 'The University of Faisalabad (TUF)',
  degree: 'Bachelor of Science in Artificial Intelligence',
  department: 'Department of Computer Sciences',
  period: '2023 – 2027',
  cgpa: '3.53',
  location: 'Faisalabad, Pakistan',
};

export const PUBLICATION = {
  venue: '28th IEEE INMIC 2026',
  status: 'Accepted · Camera-Ready Submitted · Forthcoming on IEEE Xplore',
  title: 'Comparative Analysis of Tokenized and Conventional Green Debt in Renewable Energy Financing',
  authors: 'H. Abbas, S. Zahid, M. Faisal Kamran* (Corresponding Author)',
  year: '2026',
  summary:
    'Led empirical data analysis and propensity-score matching across 284 green debt tranches (2021–2025), authored the LaTeX (IEEEtran) manuscript, and managed peer-review revisions through camera-ready acceptance.',
  metrics: [
    { value: '+14.62%', label: 'Capacity Density (p < 0.001)' },
    { value: '+12.77%', label: 'Electricity Yield Gain' },
    { value: '96.43%', label: 'Capital Allocation Rate (CARR)' },
    { value: '1.2 Days', label: 'dMRV Reporting Latency' },
  ],
  dataset: '284 Debt Tranches (2021–2025)',
};

export const SKILL_GROUPS = [
  {
    category: 'AI & Automation',
    code: '01',
    items: [
      'N8N (Multi-Agent & LangChain)',
      'OpenAI (o3, GPT-4.1-mini, GPT-4o-mini)',
      'Groq API',
      'Ollama',
      'Hugging Face',
      'OpenCV',
      'MediaPipe',
      'Prompt Engineering',
    ],
  },
  {
    category: 'Web & Backend',
    code: '02',
    items: [
      'Python',
      'TypeScript',
      'JavaScript',
      'React (18 / 19)',
      'Vite',
      'FastAPI',
      'NestJS',
      'Laravel',
      'Node.js',
      'Electron',
      'WordPress',
      'PHP',
      'SQL & PostgreSQL',
      'Supabase',
      'Airtable',
    ],
  },
  {
    category: 'Testing, Security & Tools',
    code: '03',
    items: [
      'Playwright',
      'Grafana k6',
      'Jest',
      'Volatility 3',
      'YARA',
      'Ghidra',
      'Wireshark',
      'Git',
      'Vercel',
      'Nginx',
      'LaTeX (IEEEtran)',
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What kind of roles and projects are you currently open to?',
    answer:
      'I am open to AI Automation Engineer, Full-Stack Developer, and Applied AI roles (remote or Faisalabad/Lahore hybrid), as well as high-impact freelance builds involving N8N multi-agent workflows, FastAPI/React SaaS products, and AI integrations.',
  },
  {
    question: 'How do you make AI and N8N automations reliable in production?',
    answer:
      'Instead of relying on one bloated prompt, I design hierarchical multi-agent architectures with strict JSON schemas, deterministic fallback chains (e.g., Groq cloud to local Ollama), DOM/input sanitization, and automated test harnesses.',
  },
  {
    question: 'Do you handle both frontend polish and backend infrastructure?',
    answer:
      'Yes. I ship end-to-end—from React 19 + TypeScript frontends and custom WordPress React themes to FastAPI, NestJS, Laravel, PostgreSQL/Supabase APIs, serverless Vercel endpoints, and Grafana k6 / Playwright verification.',
  },
  {
    question: 'Can you share your full CV or walk through a technical case study?',
    answer:
      'Absolutely—you can download my latest CV directly from the header or contact section, click any project card above to inspect its full technical breakdown, or reach out via email for a live demo.',
  },
];
