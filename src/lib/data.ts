/*
  ALL of the site's content lives here, and every claim in it comes from the
  résumé (Tex Resume/akshatresume.tex). When the résumé changes, change this
  file to match — and never put a number here that the résumé can't back.
*/
export const EMAIL = 'akshat16pandey@gmail.com';
export const GITHUB_USER = 'Akshat-Pandey16';
export const GITHUB_URL = 'https://github.com/Akshat-Pandey16';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/akshat16pandey/';
/* canonical positioning — used verbatim everywhere (page title, JSON-LD, hero,
   ATS). Mirrors the résumé headline "Backend Engineer | Real-Time Data & Video Systems". */
export const ROLE = 'Backend Engineer';
export const ROLE_FOCUS = 'Real-Time Data & Video Systems';
/* the official title at Intozi, as the résumé states it */
export const TITLE = 'Software Development Engineer II';
export const LOCATION = 'Gurugram, India';
/* honest availability — recruiters filter hard on this */
export const AVAILABILITY = 'Remote or relocation';
/* served same-origin from /public so the résumé view/download work.
   ⚠️ the PDF lives at: public/Akshat-Pandey-Resume.pdf — replace it whenever
   the résumé changes, and bump RESUME_UPDATED with it */
export const RESUME_FILE = '/Akshat-Pandey-Resume.pdf';
export const RESUME_DOWNLOAD_NAME = 'Akshat-Pandey-Resume.pdf';
export const RESUME_UPDATED = 'Nov 2026';

/* ⚠️ set this to your real deployed domain — powers canonical URL, OG/Twitter
   card, sitemap and JSON-LD (all in index.html). */
export const SITE_URL = 'https://akshat16pandey.netlify.app';

/* one-line positioning statement — the landing's lead, after the readout */
export const TAGLINE =
  'I build production Python systems for real-time video and data — a 700+ camera video-analytics platform, a 300+ TB video management system, an end-to-end ML platform and data ingestion for 5 highway tolling sites.';

/* ───────────────────────────── education & recognition ─────────────── */
export const EDUCATION = {
  degree: 'B.Tech, Computer Science',
  school: 'Bhilai Institute of Technology, Durg',
  period: 'Aug 2020 — May 2024',
  note: 'CPI 9.68',
};
export const AWARD = {
  title: "KAVACH'23",
  detail: "1st place — Government of India's national cybersecurity hackathon, with MeshHawk",
};

/* ───────────────────────────── experience ──────────────────────── */
export type Metric = { value: string; label: string };

/* one system I built — a résumé bullet, split so the page can be scanned */
export type Workstream = {
  name: string;
  summary: string;
  details?: string[];
  metrics: Metric[];
  stack: string[];
};

export type Experience = {
  organization: string;
  /* the official title */
  role: string;
  team: string;
  period: string;
  location: string;
  status: 'live' | 'shipped';
  description: string;
  /* headline numbers — the row a recruiter reads first */
  metrics: Metric[];
  work: Workstream[];
  stack: string[];
};

export const EXPERIENCES: Experience[] = [
  {
    organization: 'Intozi Tech',
    role: TITLE,
    team: 'Backend · leading 2 engineers',
    period: 'Jun 2024 — Present',
    location: LOCATION,
    status: 'live',
    description:
      'Intozi builds computer-vision and video-analytics products. I build the Python backends behind them — video platforms, data ingestion, async workers and the databases under them — and lead 2 engineers on the backend team.',
    metrics: [
      { value: '700+', label: 'cameras on the analytics platform' },
      { value: '300+ TB', label: 'of video under the VMS' },
      { value: '5', label: 'highway tolling sites' },
      { value: '2M+', label: 'images through the ML platform' },
      { value: '200 → 80 GB', label: 'air-gapped database' },
      { value: '10–20 s → 20–30 ms', label: 'query time' },
    ],
    work: [
      {
        name: 'Ikshana — video analytics platform',
        summary: 'Built the complete Django backend for events, alerts, AI app management and reporting.',
        details: ['Runs 700+ cameras and 10+ AI applications for automotive, police and infrastructure clients.'],
        metrics: [
          { value: '700+', label: 'cameras' },
          { value: '10+', label: 'AI apps' },
        ],
        stack: ['Python', 'Django'],
      },
      {
        name: 'Tolling & traffic — MLFF, ITMS',
        summary:
          'Built gantry data ingestion for 5 MLFF sites and ITMS deployments, merging camera reads with LiDAR vehicle length and pushing plate, time and lane to the tolling system.',
        details: [
          'Handled redundant capture on the central server and gantry-side units: synced centrally missed events, matched front and rear reads despite delayed sync, and removed duplicates before pushing to tolling.',
        ],
        metrics: [
          { value: '5', label: 'MLFF sites' },
          { value: '25K–200K+', label: 'events/day per site' },
        ],
        stack: ['Python', 'FastAPI', 'TCP · LiDAR'],
      },
      {
        name: 'Shared frame grabber',
        summary:
          'Built a FastAPI-managed service that decodes each camera once instead of once per AI app, and shares frames via POSIX shared memory with seqlocks instead of Python queues.',
        details: ['Camera groups run in separate worker processes — 175+ cameras across 2 servers at one site.'],
        metrics: [
          { value: '175+', label: 'cameras at one site' },
          { value: '1×', label: 'decode per camera' },
        ],
        stack: ['FastAPI', 'POSIX shared memory', 'seqlocks', 'OpenCV/FFmpeg'],
      },
      {
        name: 'Video management system',
        summary:
          'Built the backend and WebRTC streaming from scratch, with recording, playback, PTZ and ONVIF discovery.',
        details: ['Runs 250+ cameras and 300+ TB of recordings with 90-day retention.'],
        metrics: [
          { value: '250+', label: 'cameras' },
          { value: '300+ TB', label: 'recordings' },
          { value: '90 days', label: 'retention' },
        ],
        stack: ['Django', 'MediaMTX', 'WebRTC', 'ONVIF'],
      },
      {
        name: 'ML platform',
        summary:
          'Built the backend and most of the CV pipeline for an end-to-end ML platform: dataset upload, auto-labeling, annotator review, training, evaluation and deployment.',
        details: ['GPU training and labeling jobs run in an isolated CUDA container, managed through a sidecar status service.'],
        metrics: [
          { value: '2M+', label: 'images processed' },
          { value: '20+', label: 'models trained' },
        ],
        stack: ['Django', 'CUDA', 'Docker'],
      },
      {
        name: 'PostgreSQL — 200 GB to 80 GB',
        summary:
          'Cut an air-gapped client database (~2.5M events/day) from 200 GB to 80 GB: moved the main events table to ID-range partitions, archiving and dropping old partitions to free disk at once.',
        details: [
          '~2M rows per partition, ~110 of them for a 90-day hot window.',
          'Rebuilt indexes as composite partial ones (camera + time, unsynced rows): queries went from 10–20 s to 20–30 ms (filtered: 1+ min to 1–2 s).',
        ],
        metrics: [
          { value: '200 → 80 GB', label: 'on disk' },
          { value: '10–20 s → 20–30 ms', label: 'queries' },
        ],
        stack: ['PostgreSQL', 'partitioning', 'partial indexes'],
      },
      {
        name: 'Async workers & deployment',
        summary:
          'Moved ingestion and inference onto RabbitMQ/Celery workers with tuned prefetch and dead-letter queues to absorb traffic bursts.',
        details: [
          'Standardized client-site deployments with Docker Compose, Docker Bake and Bash.',
          'Built TCP integrations for radar-driven vehicle speed display boards.',
        ],
        metrics: [],
        stack: ['RabbitMQ', 'Celery', 'Docker Compose', 'Docker Bake', 'Bash'],
      },
    ],
    stack: ['Python', 'Django', 'FastAPI', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Celery', 'MediaMTX', 'WebRTC', 'Docker'],
  },
];

/* ───────────────────────────── skills ──────────────────────────── */
/* the résumé's own groups, in its order */
export const SKILL_GROUPS: { h: string; items: string[]; note?: string }[] = [
  { h: 'languages', items: ['Python', 'SQL', 'Bash', 'TypeScript'] },
  { h: 'backend', items: ['FastAPI', 'Django', 'asyncio', 'SQLAlchemy 2.x', 'Alembic', 'REST APIs', 'WebSockets', 'SSE'] },
  {
    h: 'data & messaging',
    items: ['PostgreSQL', 'partitioning', 'indexing', 'archiving', 'Redis', 'RabbitMQ', 'Celery', 'ARQ', 'MinIO / S3'],
  },
  {
    h: 'video & edge',
    items: ['RTSP', 'WebRTC', 'MediaMTX', 'ONVIF', 'OpenCV / FFmpeg', 'POSIX shared memory', 'TCP devices (LiDAR, radar)'],
  },
  { h: 'infrastructure', items: ['Docker', 'Docker Compose', 'Docker Bake', 'Nginx', 'Linux', 'Git', 'AWS (S3)'] },
  /* labelled as such, so nothing here reads as production experience */
  {
    h: 'from side projects',
    note: 'used in my own projects, not at work',
    items: ['scikit-learn', 'scapy', 'NetworkX', 'Ansible', 'React', 'Next.js'],
  },
];

/* ───────────────────────────── projects ────────────────────────── */
export type Project = {
  title: string;
  /* the id in URLs and commands; defaults to the last segment of `link` */
  slug?: string;
  blurb: string;
  /* the primary link — a repo, or the pull request for a contribution */
  link: string;
  /* further links shown on the detail view: PyPI, docs, the upstream repo */
  links?: { label: string; href: string }[];
  tags: string[];
  year: string;
  status: 'live' | 'active' | 'shipped' | 'merged';
  /* a short proof point shown on the card, e.g. "on PyPI" */
  badge?: string;
  /* said plainly on team projects, so nobody has to guess whose work it was */
  team?: string;
  featured?: boolean;
};

export function projectSlug(p: Project): string {
  return (p.slug ?? p.link.split('/').pop() ?? p.title).toLowerCase();
}

/* code other people install and run */
export const OPEN_SOURCE: Project[] = [
  {
    title: 'onveef',
    blurb:
      'A zeep-free Python ONVIF client for IP cameras (Profiles S/T/G/M/A/C), published on PyPI. It builds SOAP envelopes directly instead of parsing WSDL at runtime: near-instant import, two runtime dependencies (httpx, defusedxml) and XXE-safe parsing. The sans-IO core is tested against XML captured from real cameras, and a CLI covers discovery, profiles, stream URIs, snapshots and events — with retries, auth fallback, clock resync and a circuit breaker.',
    link: 'https://github.com/Akshat-Pandey16/onveef',
    links: [
      { label: 'PyPI', href: 'https://pypi.org/project/onveef/' },
      { label: 'Docs', href: 'https://akshat-pandey16.github.io/onveef/' },
    ],
    tags: ['Python', 'ONVIF', 'httpx', 'sans-IO'],
    year: '2026',
    status: 'active',
    badge: 'on PyPI',
    featured: true,
  },
  {
    title: 'MediaMTX',
    slug: 'mediamtx',
    blurb:
      'A merged fix in MediaMTX, the open-source WebRTC/RTSP media server (20K+ GitHub stars). WebRTC (WHEP) requests with no Origin header got a 403 even when all origins were allowed; the fix lets them through, merged with 3 tests.',
    link: 'https://github.com/bluenviron/mediamtx/pull/6497',
    links: [{ label: 'MediaMTX repo', href: 'https://github.com/bluenviron/mediamtx' }],
    tags: ['Go', 'WebRTC', 'WHEP'],
    year: '2026',
    status: 'merged',
    badge: 'upstream fix',
    featured: true,
  },
];

/*
  Built outside work. Checked against each repo (Nov 2026): every claim below
  is in the code, and team projects say so — an interviewer will open the repo.
*/
export const PROJECTS: Project[] = [
  {
    title: 'MeshHawk',
    blurb:
      "Maps Wi-Fi (802.11) networks from packet captures — the tool behind the KAVACH'23 national win (team of 6), rebuilt solo in 2026. Upload a pcap or sniff live in monitor mode: scapy parses the frames, NetworkX builds a graph of MAC addresses, and each cluster is flagged as a mesh or not. The heavy parsing runs on ARQ workers over Redis, behind FastAPI and PostgreSQL, and every analysis prints as a PDF report.",
    link: 'https://github.com/Akshat-Pandey16/MeshHawk',
    tags: ['Security', 'scapy', 'NetworkX', 'FastAPI'],
    year: '2023 · 2026',
    status: 'shipped',
    badge: "KAVACH'23 winner",
    team: 'team of 6 → solo rebuild',
    featured: true,
  },
  {
    title: 'Papyrus',
    blurb:
      'A self-hostable PDF web app where every tool runs as a background job. A FastAPI API queues the work to Celery workers on Redis and keeps files in S3-compatible storage, purged on a TTL — with an optional zero-retention mode, and document content masked in the logs. 20 tools, including merge, split, compress, OCR, redact and visual signing. Alpha; runs locally.',
    link: 'https://github.com/Akshat-Pandey16/papyrus',
    tags: ['FastAPI', 'Celery', 'PostgreSQL', 'S3'],
    year: '2026',
    status: 'active',
    badge: 'alpha',
  },
  {
    title: 'FOSSLove',
    blurb:
      'A catalog of free and open-source apps for Windows and Linux that builds one install script for the apps you pick. It covers winget, the Microsoft Store, APT, DNF, pacman, Flatpak and Snap. FastAPI, async SQLAlchemy, PostgreSQL and Redis sit behind a Next.js 16 front end, with accounts, shareable collections, Argon2id password hashing, and flags and rate limits an admin can change without a redeploy.',
    link: 'https://github.com/Akshat-Pandey16/fosslove',
    tags: ['FastAPI', 'PostgreSQL', 'Redis', 'Next.js'],
    year: '2026',
    status: 'shipped',
  },
  {
    title: 'HeadTogether',
    blurb:
      "A chat app built on geo-bounded rooms: only people within a room's radius can find and join it. FastAPI with WebSockets and Redis pub/sub — idempotent sends, reconnect recovery from a message cursor, presence, typing, reactions, DMs and waitlists. A solo 2026 rewrite of a 2023 hackathon project built by a team of 4.",
    link: 'https://github.com/Akshat-Pandey16/HeadTogether',
    tags: ['FastAPI', 'WebSockets', 'Redis', 'Realtime'],
    year: '2023 · 2026',
    status: 'shipped',
    team: 'team of 4 → solo rewrite',
  },
  {
    title: 'ShieldBuntu',
    blurb:
      'A browser UI that hardens Ubuntu 24.04 with 16 Ansible roles, 10 of them mapped to CIS controls. A FastAPI daemon runs apply, check (a dry run) and revert through ansible-runner, and streams every event over SSE with replay after a reconnect. PAM login, one run per target at a time. A solo rewrite of the original team-of-6 Tauri app.',
    link: 'https://github.com/Akshat-Pandey16/ShieldBuntu',
    tags: ['Security', 'FastAPI', 'Ansible', 'SSE'],
    year: '2026',
    status: 'shipped',
    team: 'v1 team of 6 → solo v2',
  },
  {
    title: 'Hoctor',
    blurb:
      'Predicts which room a device is in from nearby Wi-Fi signal strengths. You record a fingerprint per room; a per-venue scikit-learn model (kNN by default, random forest optional) is trained, saved to disk, and returns the room with per-room probabilities. Django + DRF, with a mock scanner so the full stack runs in CI.',
    link: 'https://github.com/Akshat-Pandey16/Hoctor',
    tags: ['Machine Learning', 'Django', 'scikit-learn'],
    year: '2024 · 2026',
    status: 'shipped',
  },
];

/* small repos that prove the foundations */
export const LAB_REPOS: Project[] = [
  {
    title: 'fastapi-boilerplate',
    blurb:
      'A FastAPI service template whose one service layer runs on PostgreSQL, MySQL, SQLite or MongoDB, picked by a setup script that detects what is installed. Endpoints → services → repositories, async SQLAlchemy 2.0, Pydantic v2, structlog, RFC 7807 errors and Alembic. CI runs ruff, mypy --strict and shared repository contract tests (SQLite and a real MongoDB), and applies the migrations to PostgreSQL.',
    link: 'https://github.com/Akshat-Pandey16/fastapi-boilerplate',
    tags: ['FastAPI', 'SQLAlchemy', 'MongoDB', 'mypy'],
    year: '2025 · 2026',
    status: 'shipped',
  },
];

export const ALL_PROJECTS: Project[] = [...OPEN_SOURCE, ...PROJECTS, ...LAB_REPOS];

/* ───────────────────────────── contact ─────────────────────────── */
export type ContactLink = {
  label: string;
  value: string;
  href: string;
  icon: 'resume' | 'github' | 'linkedin' | 'email';
};

export const CONTACT_LINKS: ContactLink[] = [
  { label: 'Resume', value: `PDF · updated ${RESUME_UPDATED}`, href: RESUME_FILE, icon: 'resume' },
  { label: 'GitHub', value: 'Akshat-Pandey16', href: GITHUB_URL, icon: 'github' },
  { label: 'LinkedIn', value: 'akshat16pandey', href: LINKEDIN_URL, icon: 'linkedin' },
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, icon: 'email' },
];

/* ───────────────────────────── earlier roles ───────────────────── */
/* internships — for a complete career picture ahead of Intozi */
export type PastRole = { org: string; role: string; period: string; note: string };

export const PAST_ROLES: PastRole[] = [
  { org: 'Steel Authority of India (SAIL)', role: 'Flutter Developer Intern', period: '2023', note: 'mobile app development' },
  { org: 'DRDO', role: 'R&D Intern', period: '2022', note: 'geospatial terrain analysis' },
];
