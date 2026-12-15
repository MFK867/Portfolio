export type ProjectCategory = 'All' | 'AI & Automation' | 'Full-Stack' | 'Security';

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
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  achievements: string[];
  stack: string[];
}

export interface CapabilityRow {
  number: string;
  title: string;
  detail: string;
  tools: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PROFILE = {
  name: 'Muhammad Faisal Kamran',
  shortName: 'Faisal Kamran',
  role: 'AI Automation & Full-Stack Developer',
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
  bio: 'BS Artificial Intelligence student at The University of Faisalabad (CGPA 3.53) and 28th IEEE INMIC 2026 co-author. I build multi-agent N8N workflows, FastAPI and Laravel AI backends, and React/NestJS web software that holds up under real traffic.',
  languages: ['English', 'Urdu'],
  interests: ['Sports', 'Gaming'],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'placement-bureau-ai',
    number: '01',
    title: 'Placement Bureau AI Suite',
    subtitle: 'Two live FastAPI services running behind Laravel 12 on pb.tuf.edu.pk',
    category: 'AI & Automation',
    year: '2026',
    role: 'AI & Backend Developer',
    client: 'The University of Faisalabad',
    summary:
      'Writes tailored 60–70 word student CV summaries via Groq with local Ollama fallback, and validates student portraits with a 9-point MediaPipe, OpenCV, and u2net computer-vision check.',
    challenge:
      'Graduating students uploaded inconsistent CV summaries and unusable portraits (bad lighting, angled heads, cluttered backgrounds) that campus staff had to review manually.',
    solution:
      'Built two FastAPI microservices wired into Laravel 12 on pb.tuf.edu.pk: a multi-model Groq (qwen3.8-27b, gpt-oss-20b/120b) summary generator that falls back to local Ollama (llama3.2:3b), and a MediaPipe Face Mesh + OpenCV 3D pose + rembg u2net portrait validator.',
    metrics: [
      { label: 'Vision checks', value: '9-point pipeline' },
      { label: 'Summary variants', value: '6 tracks × 10 styles' },
      { label: 'Fallback chain', value: 'Groq → Ollama' },
    ],
    highlights: [
      'Generates 60–70 word summaries across 6 career tracks and 10 writing styles in production on pb.tuf.edu.pk.',
      'Checks 3D head pose, face framing, blur, and lighting before stripping backgrounds with rembg u2net.',
      'Falls back locally to Ollama llama3.2:3b whenever cloud API limits hit.',
    ],
    stack: ['Laravel 12', 'FastAPI', 'Groq AI', 'Ollama', 'MediaPipe', 'OpenCV', 'rembg'],
    visualType: 'placement-ai',
    liveUrl: 'https://pb.tuf.edu.pk',
    githubUrl: 'https://github.com/MFK867/CV-Image-Checker',
  },
  {
    id: 'nexashield-browser',
    number: '02',
    title: 'NexaShield Anti-Detect Browser',
    subtitle: 'Local-first Chromium desktop browser for isolated profiles & automation (FYP)',
    category: 'Full-Stack',
    year: '2026',
    role: 'Lead Developer (FYP)',
    client: 'BS AI Final Year Project',
    summary:
      'Desktop Electron + React 18 browser that sandboxes profiles on disk, spoofs Canvas/WebGL/Audio/Font fingerprints deterministically, routes SOCKS5/HTTP GeoIP proxies, and exposes a local REST + CDP server on :9320.',
    challenge:
      'Most anti-detect browsers lock profiles in remote subscriptions and produce mismatched hardware fingerprints that fail cross-probe checks.',
    solution:
      'Built a local-first Electron multi-process app with per-profile disk sandboxes, seeded PRNG fingerprint emulation, a 70+ rule EasyList tracker blocker, an AES-256-GCM vault (100k PBKDF2), and Playwright-compatible CDP automation verified across Epics A–H.',
    metrics: [
      { label: 'Local vault', value: 'AES-256-GCM' },
      { label: 'Tracker blocker', value: '70+ EasyList rules' },
      { label: 'Test suites', value: 'Epics A–H passed' },
    ],
    highlights: [
      'Deterministic Canvas, WebGL, AudioContext, Client-Hints, and Font-Guard emulation validated against OS/GPU consistency rules.',
      'Live GeoIP lookup for SOCKS5/HTTP proxies with timezone and locale sync plus WebRTC leak flags.',
      'Local REST + CDP endpoint on 127.0.0.1:9320 for scripted Playwright workflows.',
    ],
    stack: ['Electron', 'TypeScript', 'React 18', 'Playwright', 'SQLite', 'CDP', 'AES-256-GCM'],
    visualType: 'nexashield',
    githubUrl: 'https://github.com/MFK867',
  },
  {
    id: 'autonomous-ai-cfo',
    number: '03',
    title: 'AI CFO & Financial Operations System',
    subtitle: '16-node hierarchical N8N + LangChain workflow led by OpenAI o3',
    category: 'AI & Automation',
    year: '2026',
    role: 'Workflow Architect',
    client: 'N8N Multi-Agent Showcase',
    summary:
      'Routes executive finance questions through an OpenAI o3 coordinator to six specialist GPT-4.1-mini agents (Planning, Accounting, Treasury, Analysis, Investment/Risk, Audit) to output P&L, DCF/IRR, and compliance reports.',
    challenge:
      'Single-prompt finance bots mix up accounting rules, cash-flow math, and risk assumptions when asked multi-part executive questions.',
    solution:
      'Split responsibilities across a 16-node hierarchical N8N graph: an apex OpenAI o3 CFO agent (toolThink) plans the analysis and delegates each calculation to one of six narrow GPT-4.1-mini sub-agents.',
    metrics: [
      { label: 'Workflow graph', value: '16 nodes' },
      { label: 'Sub-agents', value: '6 specialists' },
      { label: 'Orchestrator', value: 'OpenAI o3' },
    ],
    highlights: [
      'Separates Planning, Accounting, Treasury, Analysis, Investment/Risk, and Audit into dedicated tool-calling agents.',
      'Produces conversational P&L breakdowns, DCF/IRR summaries, and audit checks from natural-language prompts.',
      'Built modularly in N8N so teams can connect existing ledgers, spreadsheets, or chat channels.',
    ],
    stack: ['N8N', 'LangChain', 'OpenAI o3', 'GPT-4.1-mini', 'Tool Calling'],
    visualType: 'ai-cfo',
    githubUrl: 'https://github.com/MFK867/N8N',
  },
  {
    id: 'seo-keyword-pipeline',
    number: '04',
    title: 'SEO Keyword Extractor Pipeline',
    subtitle: '12-node N8N scraper turning any competitor URL into 90 ranked keywords in Airtable',
    category: 'AI & Automation',
    year: '2026',
    role: 'Automation Developer',
    client: 'Content & SEO Workflow',
    summary:
      'Triggered from a web form, fetches competitor HTML, strips scripts and DOM noise in JavaScript, and runs two GPT-4o-mini LangChain agents to write topic hierarchies and 90 intent-ranked keywords straight into Airtable.',
    challenge:
      'Auditing competitor pages by hand takes hours per URL and sends bloated raw HTML into LLM prompts, wasting tokens on navigation and script tags.',
    solution:
      'Wrote a JavaScript DOM sanitizer inside a 12-node N8N workflow so dual GPT-4o-mini agents receive clean page text and write structured topic trees plus 90 intent-scored keywords directly into Airtable.',
    metrics: [
      { label: 'Output per URL', value: '90 ranked keywords' },
      { label: 'Pipeline size', value: '12 N8N nodes' },
      { label: 'Destination', value: 'Airtable sync' },
    ],
    highlights: [
      'Web form trigger accepts any target URL and removes script, style, and boilerplate DOM noise before inference.',
      'Dual GPT-4o-mini LangChain agents separate topical hierarchy extraction from search-intent keyword scoring.',
      'Writes clean, queryable records straight into Airtable without manual CSV exports.',
    ],
    stack: ['N8N', 'GPT-4o-mini', 'LangChain', 'JavaScript', 'Airtable', 'Web Scraping'],
    visualType: 'seo-pipeline',
    githubUrl: 'https://github.com/MFK867/N8N',
  },
  {
    id: 'enterprise-pos-suite',
    number: '05',
    title: '29-Module Multi-Tenant Enterprise POS',
    subtitle: 'AI query/fraud modules, FBR/PRAL fiscal state machines & k6 load testing at Almaec',
    category: 'Full-Stack',
    year: '2026',
    role: 'AI Developer Intern',
    client: 'Almaec (On-site)',
    summary:
      'Contributed AI query and fraud modules plus Jest-tested FBR/PRAL fiscal state machines to a 29-module NestJS + React POS, passing 100% Playwright UI QA and 1,245 transactions across 300 concurrent users in Grafana k6.',
    challenge:
      'Retail POS software in Pakistan must enforce strict FBR/PRAL fiscal states and stay responsive when hundreds of terminals check out at once.',
    solution:
      'Implemented AI query and fraud modules alongside Jest-verified fiscal state machines on NestJS, SQLite WAL, and PostgreSQL, then verified UI flows in Playwright and stressed the API with Grafana k6 to 300 VUs.',
    metrics: [
      { label: 'Load test (k6)', value: '300 VUs · 100%' },
      { label: 'Transactions', value: '1,245 passed' },
      { label: 'Codebase', value: '29 modules' },
    ],
    highlights: [
      'Hit 100% pass rate on Playwright end-to-end UI tests and 1,245/1,245 transactions at 300 concurrent users in Grafana k6.',
      'Designed Jest-tested FBR/PRAL fiscal state transitions and AI query/fraud checks in NestJS & TypeScript.',
      'Also shipped React 19 + Vite + Supabase corporate sites (Almaec, Alliance Media, Uresoft), a custom WordPress React theme, and serverless Vercel email APIs.',
    ],
    stack: ['NestJS', 'TypeScript', 'React 19', 'PostgreSQL', 'SQLite WAL', 'Playwright', 'Grafana k6', 'Jest'],
    visualType: 'enterprise-pos',
  },
  {
    id: 'zeroday-dfir-suite',
    number: '06',
    title: 'Six End-to-End DFIR Investigations',
    subtitle: 'Memory forensics, malware reversing, disk/mobile triage & PCAP carving',
    category: 'Security',
    year: '2026',
    role: 'Digital Forensics Intern (Dept. 06)',
    client: 'ZeroDay Reapers × TheXSSRat',
    summary:
      'Completed six full incident-response investigations spanning Stuxnet RAM dumps in Volatility 3 & YARA, static/dynamic reversing in Ghidra & x64dbg, disk/Android timelines in Autopsy/Plaso/ALEAPP, and PCAP carving in Wireshark & Zeek.',
    challenge:
      'Reconstructing real attacks requires correlating evidence across volatile RAM, disk hives, mobile filesystems, and raw packet captures without breaking chain of custody.',
    solution:
      'Investigated six lab and real-world evidence sets end to end—writing YARA signatures, reverse-engineering binaries, building Plaso super-timelines, and carving exfiltrated files from PCAPs.',
    metrics: [
      { label: 'Cases closed', value: '6 investigations' },
      { label: 'RAM capture', value: 'stuxnet.vmem' },
      { label: 'Coverage', value: 'RAM · Disk · Net' },
    ],
    highlights: [
      'Hunted injected processes in stuxnet.vmem with Volatility 3 and custom YARA detection rules.',
      'Disassembled and debugged malware samples in Ghidra and x64dbg.',
      'Built timelines and extracted artifacts using Autopsy, Plaso, ALEAPP, Wireshark, and Zeek.',
    ],
    stack: ['Volatility 3', 'YARA', 'Ghidra', 'x64dbg', 'Autopsy', 'Plaso', 'ALEAPP', 'Wireshark', 'Zeek'],
    visualType: 'dfir-forensics',
  },
];

export const CAPABILITIES: CapabilityRow[] = [
  {
    number: '01',
    title: 'Multi-agent N8N & LLM workflows',
    detail:
      'Tool-calling pipelines that scrape, sanitize, route decisions across specialized agents, and sync directly with Airtable, CRMs, or internal databases.',
    tools: 'N8N · LangChain · OpenAI o3 · GPT-4.1-mini · Groq · Ollama',
  },
  {
    number: '02',
    title: 'Full-stack web apps & APIs',
    detail:
      'React frontends, TypeScript/Python/PHP backends, fiscal or admission workflows, custom WordPress React themes, and serverless Vercel endpoints.',
    tools: 'React 19 · TypeScript · FastAPI · NestJS · Laravel · PostgreSQL · Supabase',
  },
  {
    number: '03',
    title: 'Computer vision & applied AI tools',
    detail:
      'Portrait and document validation pipelines, voice-enabled admission chatbots (95% FAQ accuracy), and candidate-recruiter matching tools.',
    tools: 'MediaPipe · OpenCV · rembg u2net · Streamlit · Prompt Engineering',
  },
  {
    number: '04',
    title: 'Load testing, QA & security forensics',
    detail:
      'Playwright end-to-end suites, Grafana k6 stress benchmarks up to 300+ concurrent users, anti-detect browser engineering, and DFIR triage.',
    tools: 'Playwright · Grafana k6 · Jest · Volatility 3 · Ghidra · Wireshark',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'zeroday',
    company: 'ZeroDay Reapers (× TheXSSRat)',
    role: 'Digital Forensics Intern — Dept. 06 (Cohort 1)',
    period: 'Sep 2026 – Oct 2026',
    location: 'Remote',
    achievements: [
      'Executed six end-to-end DFIR investigations covering volatile memory (stuxnet.vmem in Volatility 3 & YARA), malware reverse engineering (Ghidra, x64dbg), disk/mobile artifacts (Autopsy, Plaso, ALEAPP), and PCAP carving (Wireshark, Zeek).',
    ],
    stack: ['Volatility 3', 'YARA', 'Ghidra', 'x64dbg', 'Autopsy', 'Plaso', 'ALEAPP', 'Wireshark', 'Zeek'],
  },
  {
    id: 'almaec',
    company: 'Almaec',
    role: 'AI Developer Intern',
    period: 'Jun 2026 – Sep 2026',
    location: 'Faisalabad, Pakistan (On-site)',
    achievements: [
      'Contributed to a 29-module multi-tenant Enterprise POS Platform (NestJS, TypeScript, React, SQLite WAL, PostgreSQL), designing AI query/fraud modules and FBR/PRAL fiscal state machines (Jest).',
      'Ran Playwright QA (100% UI pass) and Grafana k6 load tests sustaining 1,245 transactions at 100% success across 300 concurrent users.',
      'Built and deployed React 19 + Vite + Supabase corporate websites (Almaec, Alliance Media, Uresoft), packaged a custom WordPress React theme, and implemented serverless Vercel email and newsletter APIs.',
    ],
    stack: ['NestJS', 'TypeScript', 'React 19', 'PostgreSQL', 'Supabase', 'WordPress', 'Playwright', 'Grafana k6', 'Jest'],
  },
  {
    id: 'nextech',
    company: 'Nextech (Nextech Skills)',
    role: 'Web Development Intern',
    period: 'Jul 2025 – Sep 2025',
    location: 'Faisalabad, Pakistan',
    achievements: [
      'Built an AI Support Chatbot (JavaScript, LLM API with voice input) answering admission FAQs at 95% accuracy and cutting support tickets by 60%, plus a Python/Streamlit/SQLite Job Seeker & Recruiter AI Matcher.',
      'Built responsive Matric, Intermediate, and Technical Education portals with PHP admission workflows and a desktop Fee Challan System (Python, Tkinter, ReportLab, PyInstaller) automating billing for 500+ students.',
    ],
    stack: ['JavaScript', 'LLM API', 'Python', 'Streamlit', 'PHP', 'SQLite', 'Tkinter', 'ReportLab'],
  },
];

export const EDUCATION = {
  institution: 'The University of Faisalabad (TUF)',
  degree: 'BS in Artificial Intelligence',
  department: 'Department of Computer Sciences',
  period: '2023 – 2027',
  cgpa: '3.53',
  location: 'Faisalabad, Pakistan',
};

export const PUBLICATION = {
  venue: '28th IEEE INMIC 2026',
  status: 'Accepted · Camera-ready submitted · Forthcoming on IEEE Xplore',
  title: 'Comparative Analysis of Tokenized and Conventional Green Debt in Renewable Energy Financing',
  authors: 'H. Abbas, S. Zahid, M. Faisal Kamran* (Corresponding Author)',
  year: '2026',
  summary:
    'As corresponding author, led empirical data analysis and propensity-score matching across 284 debt tranches (2021–2025), authored the LaTeX (IEEEtran) manuscript, and handled peer-review revisions through camera-ready submission.',
  metrics: [
    { value: '+14.62%', label: 'Capacity density (p < 0.001)' },
    { value: '+12.77%', label: 'Electricity yield' },
    { value: '96.43%', label: 'Capital allocation rate (CARR)' },
    { value: '1.2 days', label: 'dMRV reporting latency' },
  ],
  dataset: '284 debt tranches (2021–2025)',
};

export const SKILL_GROUPS = [
  {
    category: 'AI & Automation',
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
    items: [
      'Python',
      'TypeScript',
      'JavaScript',
      'React (18/19)',
      'Vite',
      'WordPress',
      'FastAPI',
      'Laravel',
      'NestJS',
      'Node.js',
      'Electron',
      'PHP',
      'SQL',
      'PostgreSQL',
      'Supabase',
      'Airtable',
    ],
  },
  {
    category: 'Testing, Security & Tools',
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
      'LaTeX',
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What roles or contract work are you open to?',
    answer:
      'Full-time or contract roles in AI automation (N8N/LangChain), backend/full-stack engineering (FastAPI, NestJS, React), and applied AI integrations—remote worldwide or on-site/hybrid in Pakistan.',
  },
  {
    question: 'How do you keep multi-agent workflows reliable in production?',
    answer:
      'I split complex tasks into narrow agents with structured outputs, sanitize raw inputs before they reach the model, wire in local or secondary model fallbacks (such as Groq to Ollama), and test failure paths before handoff.',
  },
  {
    question: 'Can you handle frontend, backend, and deployment together?',
    answer:
      'Yes. Most of my recent work covers the full path—React/TypeScript interfaces, FastAPI/NestJS/Laravel APIs, PostgreSQL or Supabase schemas, Playwright and Grafana k6 verification, and Vercel or Nginx deployment.',
  },
  {
    question: 'Where can I check your full resume or code?',
    answer:
      'You can open my latest CV directly from the top navigation or footer, click any project card on this page for the architecture breakdown, or browse repositories on github.com/MFK867.',
  },
];
