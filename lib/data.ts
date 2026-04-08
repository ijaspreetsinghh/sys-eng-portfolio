export const SOCIAL_LINKS = {
  linkedin:  "https://www.linkedin.com/in/ijaspreetsinghh/",
  email:     "hi@jaspreetsingh.dev",
  github:    "https://github.com/ijaspreetsinghh",
  instagram: "https://instagram.com/jaspr0789",
};

export const about = {
  name: "Jaspreet Singh",
  pronunciation: "Jus-preet",
  tagline: "Full-Stack Engineer · Next.js · Flutter · Python · DevOps · AI Systems",
  location: "Hoshiarpur, Punjab, India",
  bio: [
    "I'm Jaspreet — an independent full-stack systems engineer based in Punjab, India. I specialize in building production-grade systems that scale reliably under real-world constraints.",
  "Over the past 6+ years, I’ve worked with global clients to design and ship AI-powered SaaS platforms, enterprise systems, and cross-platform applications. I focus on ownership — taking systems from idea to production with clean architecture, automation, and long-term reliability.",
  "My stack spans Flutter, Next.js, React, TypeScript, PostgreSQL, Supabase, and Node.js. I handle systems end-to-end — from architecture and data modeling to CI/CD, deployment, and observability."],
  mindset: {
    heading: "The Mindset Behind the Code.",
    accent: "Code.",
    paragraphs: [
      "I don't just write code — I build products. My journey started with a fascination for how complex systems interact, which evolved into a career focused on bridging the gap between business goals and technical excellence.",
      "I believe great software is invisible. It should be so intuitive and performant that the user forgets they're interacting with a machine. That philosophy drives every architectural decision I make.",
      "When I'm not architecting systems, you'll find me exploring the latest in AI, contributing to open source, or helping the next generation of engineers find their footing.",
    ],
  },
  experience: [
    {
      company: "Marks Emballage",
      url: "http://marksgroup.in/",
      role: "Full Stack Developer — Automation & Scalable Systems",
      period: "Jul 2024 – Present",
      location: "Baddi, India",
      bullets: [
        "Architected and deployed a multi-tenant ERP platform for a production manufacturing environment, handling inventory, workflows, and reporting across multiple business units",
        "Designed automated backup and data sync pipelines using GitHub Actions and cloud storage, eliminating manual processes",
        "Delivered all systems with production-grade architecture: CI/CD pipelines, Vercel deployments, and Supabase backends",
      ],
      stack: ["Next.js", "Node.js", "Python", "Supabase", "GitHub Actions", "Docker", "Vercel", "AWS"],
    },
    {
      company: "Freelance",
      url: "https://jaspreetsingh.dev",
      role: "Full Stack Developer",
      period: "May 2021 – Present",
      location: "Hoshiarpur, India",
      bullets: [
        "Built and shipped multiple Flutter mobile apps for clients across agriculture, logistics, and services — handling full cycle from design to Play Store / App Store deployment",
        "Built UrbanRoutes, a real-time transport and route management system for scheduling employee and guest commutes",
        "Developed VillageWala, an agriculture-focused marketplace enabling feed and medicine purchases, vet bookings, and in-app messaging",
        "Delivered high-performance marketing and product sites using Next.js, consistently achieving strong Core Web Vitals and SEO scores",
        "Integrated AI features (LLM-powered tools, automation workflows) into client products to improve UX and reduce manual work",
      ],
      stack: ["Flutter", "Next.js", "Supabase", "Node.js", "Python", "AI APIs"],
    },
    {
      company: "Codrity Technologies",
      url: "http://codrity.com/",
      role: "Application Developer",
      period: "Jan 2021 – Aug 2021",
      location: "Punjab, India",
      bullets: [],
      stack: [],
    },
    {
      company: "Codrity Technologies",
      url: "http://codrity.com/",
      role: "Website Developer Intern",
      period: "Apr 2017 – Jun 2018",
      location: "Hoshiarpur, India",
      bullets: [],
      stack: [],
    },
  ],
  education: [
    {
      institution: "I. K. Gujral Punjab Technical University",
      degree: "MBA — Management Information Systems",
      period: "2021 – 2023",
    },
    {
      institution: "I. K. Gujral Punjab Technical University",
      degree: "B.Tech — Computer Science",
      period: "2017 – 2021",
    },
    {
      institution: "C-DAC Mohali",
      degree: "PHP Technologies — Information Technology",
      period: "2019",
    },
  ],
  certifications: [
    "JavaScript Algorithms and Data Structures — freeCodeCamp",
    "Front-End Development Libraries — freeCodeCamp",
    "Back-End Development and APIs — freeCodeCamp",
  ],
  honors: [
    "Master of the Known Flutter Universe",
    "Conqueror of all things Flutter!",
  ],
};

export const projects = [
  {
    id: "bookdrive",
    index: "01",
    name: "BookDrive — UK Driving License Prep Platform",
    desc: "AI-powered driving theory test prep platform for the UK market — gamified quizzes, adaptive learning, and a public leaderboard.",
    tags: ["Next.js", "TypeScript", "OpenAI API", "PostgreSQL", "Tailwind CSS"],
    type: "AI / SaaS",
    liveUrl: "https://www.bookdrive.io/",
    diagram: [
      { text: "User (Browser)", highlight: true },
      { text: "  └─ Next.js App Router (UI + API routes)" },
      { text: "       ├─ OpenAI API → quiz generation" },
      { text: "       ├─ Database → user progress + scores" },
      { text: "       └─ Leaderboard service → ranked results" },
    ],
    problem:
      "Learner drivers in the UK struggle with dry, repetitive theory test prep. Existing tools are static question banks with no personalisation or engagement mechanics.",
    solution:
      "An AI-powered platform that generates contextual quiz questions, adapts difficulty based on performance, and adds a gamified public leaderboard to drive engagement. Built for the UK market with future expansion to other countries in mind.",
    architecture:
      "Next.js App Router for the full-stack application. AI-generated quiz content via OpenAI API with prompt templates tuned for UK Highway Code accuracy. PostgreSQL for user progress, scores, and leaderboard data. Internationalisation-ready routing structure for future country expansion.",
    deployment: "Cloud infrastructure — details under NDA",
    cicd: "Automated build and deploy pipeline",
    challenges:
      "Ensuring AI-generated questions are accurate and aligned with the official UK Highway Code. Built a review layer with confidence scoring and flagging for human review before questions go live.",
    learnings:
      "Gamification mechanics (streaks, leaderboards, badges) meaningfully improve daily active usage. The leaderboard alone drove a significant increase in return visits.",
  },
  {
    id: "multi-tenant-erp",
    index: "02",
    name: "Multi-Tenant ERP — Label Manufacturing",
    desc: "Production-grade multi-tenant ERP for label manufacturers — real-time order management, automated production scheduling, and machine load balancing across multiple companies and locations.",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Sentry"],
    type: "Full-Stack",
    liveUrl: "https://www.marksgroup.app/",
    diagram: [
      { text: "Company A / Company B (isolated tenants)", highlight: true },
      { text: "  └─ Next.js App Router (UI + API)" },
      { text: "       ├─ Supabase Auth → role + permission check" },
      { text: "       ├─ PostgreSQL + RLS → tenant-scoped data" },
      { text: "       ├─ Auto-scheduler → machine load balancing" },
      { text: "       ├─ Supabase Realtime → live order board" },
      { text: "       └─ Sentry → error tracking + alerts" },
    ],
    problem:
      "Label manufacturers operating across multiple locations had no unified system — production orders were tracked in spreadsheets, machine scheduling was manual, and there was no real-time visibility into order status or capacity.",
    solution:
      "A multi-tenant ERP where each company and location is fully isolated. As a production order comes in, the system auto-schedules it based on current machine load — no manual dispatch needed. Role and permission-based access ensures each user sees only what they're authorised to. Built through many iterations to get the scheduling logic and data model right.",
    architecture:
      "Next.js App Router frontend and API routes. Supabase for database, auth, realtime subscriptions, and storage. Tight Row Level Security policies in PostgreSQL ensure complete tenant isolation — no cross-company data leakage is architecturally possible. Webhooks for external integrations. Sentry for error tracking and alerting. Bot protection on all public-facing endpoints. CSV export for reporting.",
    deployment: "Vercel (frontend + API) · Supabase (DB + auth + realtime + storage)",
    cicd: "GitHub Actions — lint → type-check → build → deploy",
    challenges:
      "Designing the automated production scheduling engine that accounts for machine load, order priority, and shift availability — and making it reliable enough that operators trust it over manual scheduling. Went through multiple iterations of the scheduling algorithm and data model before it was production-ready.",
    learnings:
      "Row Level Security in Postgres is the right foundation for multi-tenant SaaS — but it requires careful, systematic policy design. Realtime subscriptions via Supabase made the live order board possible without any custom WebSocket infrastructure.",
  },{
    id: "traineasy",
    index: "03",
    name: "TrainEasy Web — Health & Measurements Tracker",
    desc: "Membership-based web platform for tracking body measurements, water intake, meals, and connecting with a coach. Self-hosted on a custom VPS.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Node.js", "VPS"],
    type: "Full-Stack",
    liveUrl: "https://traineasy.teamsouravfitness.com/",
    diagram: [
      { text: "User (Browser / PWA)", highlight: true },
      { text: "  └─ Next.js frontend" },
      { text: "       └─ Custom Node.js API" },
      { text: "            ├─ PostgreSQL → users, meals, measurements" },
      { text: "            └─ VPS (Nginx reverse proxy)" },
    ],
    problem:
      "Fitness apps are either too simple (basic workout loggers) or too expensive (full gym management platforms). Coaches and small gyms needed something in between — a platform that handles memberships, tracks client progress, and enables direct coach communication.",
    solution:
      "A membership-based platform where users track meals, water intake, and body measurements over time. Members can connect with their coach directly in-app. Gym admins manage memberships and access. Built as a PWA for installability without an app store.",
    architecture:
      "Next.js fullstack application with a custom Node.js backend. PostgreSQL for all user, membership, and tracking data. Self-hosted on a VPS with custom deployment and reverse proxy configuration — not reliant on managed platforms.",
    deployment: "Custom VPS — self-hosted with Nginx reverse proxy",
    cicd: "GitHub Actions → SSH deploy to VPS",
    challenges:
      "Managing the VPS infrastructure — SSL, reverse proxy, zero-downtime deploys, and database backups — without the safety net of a managed platform. Built a deployment script that handles all of this reliably.",
    learnings:
      "Self-hosting gives full control but requires owning every layer of the stack. The operational knowledge gained is valuable — understanding what managed platforms abstract away makes you a better engineer.",
  },
  {
    id: "urban-route-nemt",
    index: "04",
    name: "Urban Route — NEMT Fleet Management",
    desc: "Cross-platform fleet management suite for Non-Emergency Medical Transport — Admin, Driver, and Passenger apps with real-time ride sync.",
    tags: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Google Maps API"],
    type: "Mobile",
    liveUrl: "https://urbroute.com/",
    diagram: [
      { text: "Admin App · Driver App · Passenger App", highlight: true },
      { text: "  └─ Flutter (single codebase → Web, iOS, Android)" },
      { text: "       ├─ Supabase Realtime → live ride sync" },
      { text: "       ├─ PostgreSQL → trips, users, scheduling" },
      { text: "       └─ Google Maps API → routing + ETA" },
    ],
    problem:
      "NEMT operators were dispatching rides via phone calls with no real-time driver tracking, no passenger self-service booking, and no live sync between drivers and passengers.",
    solution:
      "Three interconnected Flutter apps — Admin (dispatch + fleet overview), Driver (trip management + navigation), Passenger (booking + live ride tracking). Rides can be scheduled by admin or booked directly by users. Driver and passenger apps stay in sync in real time throughout the trip lifecycle.",
    architecture:
      "Flutter for all three apps — single codebase targeting Web, iOS, and Android. Supabase Realtime for live location and trip status sync between driver and passenger. PostgreSQL for trip, user, and scheduling data. Google Maps API for routing and ETA.",
    deployment: "Supabase (backend) · App Store · Play Store · Web",
    cicd: "GitHub Actions with Fastlane for automated iOS and Android builds",
    challenges:
      "Keeping driver and passenger apps in sync in real time without draining device batteries. Used adaptive update frequency — high frequency during active trips, sparse polling when idle.",
    learnings:
      "Flutter is genuinely viable for complex multi-role apps. Supabase Realtime removed the need for a custom WebSocket server entirely — the right abstraction for this use case.",
  },
  {
    id: "traineasy-mobile",
    index: "05",
    name: "TrainEasy Mobile — Fitness & Exercise App",
    desc: "Membership-based fitness app on Android — expert-designed workout plans, meal planner, exercise tracking, and gym membership management.",
    tags: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Play Store"],
    type: "Mobile",
    liveUrl: "https://play.google.com/store/apps/details?id=com.tsf.swj.traineasy",
    diagram: [
      { text: "User (Android)", highlight: true },
      { text: "  └─ Flutter app" },
      { text: "       ├─ Supabase → auth + user data" },
      { text: "       ├─ PostgreSQL → workouts, meals, memberships" },
      { text: "       └─ Membership gate → plan-based access control" },
    ],
    problem:
      "Gym-goers and solo trainers had no single app that combined structured workout plans, meal tracking, and gym membership management — they were juggling multiple apps with no unified progress view.",
    solution:
      "A membership-based Flutter app where users follow expert-designed exercise plans, log meals, and track progress over time. Gym admins manage memberships and assign plans. Works for solo training and group/gym environments.",
    architecture:
      "Flutter mobile app targeting Android. Supabase for auth, realtime data, and storage. PostgreSQL for workouts, meal logs, body metrics, and membership records. Membership-based access control gates premium plans and coach features.",
    deployment: "Google Play Store",
    cicd: "GitHub Actions with Fastlane for automated Play Store builds and submissions",
    challenges:
      "Designing a flexible workout plan structure that works for both solo users following preset plans and coaches assigning custom plans to members. Solved with a plan template system that supports both use cases.",
    learnings:
      "Membership-gated features need to be enforced at the data layer, not just the UI. Supabase RLS policies ensured users could only access content their membership tier allowed.",
  },
  
  {
    id: "petspos",
    index: "06",
    name: "PetsPOS — Multi-Platform Point of Sale",
    desc: "AI-enhanced POS system for US pet businesses — multi-organisation, cross-platform (desktop, web, mobile), with stock analytics and AI-powered reorder predictions.",
    tags: ["Flutter", "Dart", "Supabase", "PostgreSQL", "AI Analytics"],
    type: "AI / SaaS",
    liveUrl: "https://petsposai.web.app/home",
    diagram: [
      { text: "Desktop · Web · iOS · Android", highlight: true },
      { text: "  └─ Flutter (single codebase)" },
      { text: "       ├─ Supabase → multi-org data + auth" },
      { text: "       ├─ PostgreSQL → transactions, inventory" },
      { text: "       └─ AI analytics → stock predictions + alerts" },
    ],
    problem:
      "Pet store owners in the US were managing inventory manually — frequent stockouts on popular items, overstock on slow movers, and no cross-location visibility for multi-store operators.",
    solution:
      "A full POS system covering sales, inventory, and reporting — running on desktop, web, and mobile from a single Flutter codebase. Multi-organisation support for chains. AI-powered stock analytics surface reorder predictions and stockout alerts before they become a problem.",
    architecture:
      "Flutter for cross-platform UI (desktop, web, iOS, Android). Supabase for multi-tenant data, auth, and realtime stock updates. PostgreSQL for transactions, inventory, and organisation data. AI analytics layer for stock trend analysis and reorder predictions.",
    deployment: "Supabase (backend) · Web · Desktop · App Store · Play Store",
    cicd: "GitHub Actions with platform-specific build targets",
    challenges:
      "Building a POS that works reliably offline (desktop) and online (web/mobile) with consistent data sync. Implemented an offline-first transaction queue that syncs when connectivity is restored.",
    learnings:
      "Flutter for desktop is underrated — the same codebase that runs on mobile runs on Windows and macOS with minimal adaptation. For a POS system, this dramatically reduced development and maintenance cost.",
  },
  {
    id: "voicify",
    index: "07",
    name: "Voicify — Speech to Text Mobile App",
    desc: "Privacy-first mobile app that converts speech to text in real time using Flutter and Google's Speech Synthesis library — no audio ever leaves the device.",
    tags: ["Flutter", "Dart", "Speech Synthesis", "Google APIs"],
    type: "Mobile",
    liveUrl: "https://play.google.com/store/apps/details?id=tech.abps.voicify&pli=1",
    diagram: [
      { text: "User (iOS / Android)", highlight: true },
      { text: "  └─ Flutter app" },
      { text: "       ├─ Speech synthesis library → on-device recognition" },
      { text: "       ├─ Google Speech API → transcription" },
      { text: "       └─ Local storage only → no server, no upload" },
    ],
    problem:
      "Existing transcription apps store audio on remote servers — a privacy concern for classrooms, legal settings, and personal use. Users needed a simple, reliable transcription tool that keeps data local.",
    solution:
      "A Flutter mobile app using Google's default speech synthesis services for on-device transcription. Real-time text output, local-only storage — no audio is recorded or transmitted. Clean, minimal UI focused on the transcription task.",
    architecture:
      "Flutter mobile app. Speech-to-text via Flutter's speech synthesis library backed by Google's on-device recognition. All transcribed text stored locally on device only. No backend, no server, no data transmission.",
    deployment: "App Store · Play Store",
    cicd: "GitHub Actions with Fastlane for automated store submissions",
    challenges:
      "Speech recognition accuracy varies across devices and accents. Surfaced confidence indicators in the UI so users know when to re-speak a phrase rather than silently getting wrong output.",
    learnings:
      "On-device ML capabilities in modern phones are powerful enough for real-time transcription without any server infrastructure. Privacy-by-architecture is a genuine product differentiator.",
  },
  {
    id: "sanandin-infotech",
    index: "08",
    name: "Sanandin Infotech — Corporate Website",
    desc: "Performance-focused corporate website for an IT services company based in Dehradun.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    type: "Web",
    liveUrl: "https://www.sanandinfotech.com/",
    diagram: [
      { text: "Visitor (Browser)", highlight: true },
      { text: "  └─ Next.js static site (SSG)" },
      { text: "       ├─ JSON-LD structured data → SEO" },
      { text: "       └─ Vercel Edge CDN → global delivery" },
    ],
    problem:
      "The company had no web presence — losing potential clients to competitors with polished, discoverable sites.",
    solution:
      "A fast, SEO-optimised corporate landing page with structured data, strong Core Web Vitals, and a clean design that communicates the company's services clearly.",
    architecture:
      "Next.js static generation. Structured JSON-LD for SEO. Vercel Edge for global CDN delivery.",
    deployment: "Vercel",
    cicd: "GitHub Actions → Vercel deploy",
    challenges:
      "Achieving strong Lighthouse scores while keeping the design polished. Used CSS-only animations and deferred non-critical assets.",
    learnings:
      "Static generation with Vercel Edge is the right default for corporate landing pages — fast globally, zero maintenance overhead.",
  },
  {
    id: "vision-immigration",
    index: "09",
    name: "Vision Immigration — Agency Landing Page",
    desc: "Clean, fast landing page for an immigration firm based in Punjab — built to convert visitors into enquiries.",
    tags: ["Next.js", "Prismic CMS", "TypeScript", "Tailwind CSS"],
    type: "Web",
    liveUrl: "https://vision-immigration.vercel.app/",
    diagram: [
      { text: "Visitor (Browser)", highlight: true },
      { text: "  └─ Next.js static site (ISR)" },
      { text: "       ├─ Prismic CMS → content via REST API" },
      { text: "       ├─ Prismic webhook → Vercel deploy hook" },
      { text: "       └─ Vercel Edge CDN → global delivery" },
    ],
    problem:
      "The immigration firm had no online presence and was losing potential clients who couldn't find them or verify their credibility.",
    solution:
      "A professional landing page with Prismic as a headless CMS so the client can update content without developer involvement. Webhooks trigger automatic redeployment on content changes.",
    architecture:
      "Next.js static site with Prismic CMS via REST API. ISR for near-instant content updates. Vercel webhook integration for automatic rebuilds on content publish.",
    deployment: "Vercel + Prismic webhooks",
    cicd: "Prismic webhook → Vercel deploy hook",
    challenges:
      "Keeping the site fast while pulling content from an external CMS. ISR with short revalidation gave the right balance of freshness and performance.",
    learnings:
      "Headless CMS + ISR is the ideal pattern for client sites. Clients love managing their own content; developers love not being pinged for copy changes.",
  },
];

export const infraItems = [
  {
    label: "Deployment",
    value: "Vercel · VPS (Nginx) · Supabase",
    detail: "Zero-downtime deploys, edge functions, managed Postgres, and self-hosted custom architecture",
  },
  {
    label: "CI/CD",
    value: "GitHub Actions",
    detail: "Automated lint → type-check → build → deploy pipelines on every push",
  },
  {
    label: "Automation",
    value: "Webhooks · Cron jobs · Realtime subscriptions",
    detail: "Auto-scheduling, background sync, Supabase Realtime for live data",
  },
  {
    label: "Observability",
    value: "Error Tracking · Logs · Uptime · Alerts",
    detail: "Full observability stack: error tracking with source maps, structured logging, uptime checks, and real-time alerting — every production system is instrumented from day one",
  },
  {
    label: "Security",
    value: "Row Level Security · Bot protection · RBAC",
    detail: "Postgres RLS for tenant isolation, permission-based access control, bot protection on public endpoints",
  },
];

export const aiItems = [
  {
    name: "OpenAI API",
    desc: "Production integrations for content generation, quiz creation, and adaptive learning systems.",
  },
  {
    name: "Prompt Engineering",
    desc: "Versioned prompt templates, accuracy review layers, and confidence scoring for AI-generated content.",
  },
  {
    name: "AI Analytics",
    desc: "Stock trend analysis, reorder predictions, and sales pattern recognition in production POS systems.",
  },
  {
    name: "On-Device AI",
    desc: "Google Speech Synthesis for privacy-first, server-free real-time transcription in mobile apps.",
  },
];

export const skills = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Flutter", "Dart"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Python", "Deno", "tRPC", "REST APIs", "GraphQL", "PostgreSQL", "Supabase", "Firebase"],
  },
  {
    category: "DevOps & Cloud",
    items: ["GitHub Actions", "Docker", "Vercel", "AWS (S3, Lambda, SWA)", "VPS / Nginx", "CI/CD Pipelines"],
  },
  {
    category: "Monitoring & Ops",
    items: ["Sentry", "Error Alerting", "Uptime Monitoring", "Performance Budgets", "Log Management"],
  },
  {
    category: "CMS & Content",
    items: ["Prismic", "Contentful", "Sanity", "WordPress", "Headless CMS", "ISR / SSG"],
  },
  {
    category: "AI / ML",
    items: ["OpenAI API", "Google Gemini", "Prompt Engineering", "LLM Integration", "On-Device AI", "AI Analytics"],
  },
  {
    category: "AI Dev Tools",
    items: ["Cursor IDE", "GitHub Copilot", "Kiro", "Claude", "ChatGPT", "AI Code Review"],
  },
  {
    category: "Tools & Workflow",
    items: ["Git", "Figma", "Fastlane", "Postman", "Linear", "Notion"],
  },
];

// Grouped stack sections for the /stack page
export const stackSections = [
  {
    id: "ai-engineering",
    label: "AI-Accelerated Engineering",
    heading: "Ship faster with AI",
    desc: "I use AI as a force multiplier across the entire development cycle — not just for code completion, but for architecture decisions, debugging, documentation, and delivery. What takes a traditional team days, I ship in hours.",
    items: [
      {
        icon: "⌘",
        title: "AI-Assisted Development",
        desc: "Cursor IDE + GitHub Copilot for real-time code generation, refactoring, and review. Reduces boilerplate by 60–70% and catches bugs before they ship.",
      },
      {
        icon: "◈",
        title: "Efficient API Token Usage",
        desc: "Smart prompt caching, model routing (GPT-4o vs GPT-4o-mini), and response streaming to cut AI API costs by up to 80% without sacrificing quality.",
      },
      {
        icon: "⬡",
        title: "LLM Integration in Production",
        desc: "OpenAI, Gemini, and Anthropic APIs integrated into real products — quiz generation, content pipelines, NL-to-SQL, and intelligent automation workflows.",
      },
      {
        icon: "→",
        title: "AI-Powered Architecture Planning",
        desc: "Using AI to rapidly prototype system designs, generate ERDs, review security posture, and produce technical documentation — compressing weeks of planning into hours.",
      },
    ],
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    heading: "How I Ship",
    desc: "Systems thinking from local dev to production. Every project ships with a real deployment strategy, automated pipelines, and production-grade observability.",
    items: [],  // uses infraItems
  },
  {
    id: "monitoring",
    label: "Monitoring & Reliability",
    heading: "Always-On Observability",
    desc: "Production systems need eyes. I instrument every deployment with error tracking, uptime monitoring, and alerting so issues are caught before users notice.",
    items: [
      {
        icon: "◉",
        title: "Error Tracking & Alerting",
        desc: "Sentry, Bugsnag, and custom webhook alerts. Source-mapped stack traces, release tracking, and alert rules that page on critical errors — not noise.",
      },
      {
        icon: "↑",
        title: "Uptime Monitoring",
        desc: "Automated uptime checks (BetterUptime, UptimeRobot) with instant Slack/email alerts on downtime. SLA tracking and incident response workflows built in.",
      },
      {
        icon: "≡",
        title: "Structured Logging",
        desc: "JSON-structured request logs, slow query detection, and audit trails. Queryable logs via Logtail, Axiom, or Cloudwatch — not just terminal noise.",
      },
      {
        icon: "⚡",
        title: "Performance Budgets",
        desc: "Lighthouse CI in every pipeline. Core Web Vitals tracked per deploy. Performance regressions caught in PR review, not after launch.",
      },
      {
        icon: "◎",
        title: "Real-Time Dashboards",
        desc: "Vercel Analytics, Supabase dashboard, and custom metrics endpoints. At-a-glance health for active users, DB query times, and API response rates.",
      },
      {
        icon: "⬡",
        title: "Automated Incident Response",
        desc: "GitHub Actions workflows triggered on alert webhooks. Auto-rollback on failed health checks, Slack notifications with context, and runbook links.",
      },
    ],
  },
  {
    id: "cms",
    label: "CMS & Content",
    heading: "Headless Content Architecture",
    desc: "I build content-driven sites with headless CMS platforms that give clients full editorial control without touching code — and give developers clean APIs.",
    items: [
      {
        icon: "P",
        title: "Prismic",
        desc: "Slice-based content modelling with ISR. Webhook-triggered Vercel rebuilds on publish. Used in production for client marketing sites.",
      },
      {
        icon: "C",
        title: "Contentful",
        desc: "Structured content with rich type system. GraphQL API for flexible querying. Ideal for multi-locale, multi-channel content delivery.",
      },
      {
        icon: "W",
        title: "WordPress (Headless)",
        desc: "WP as a backend CMS with Next.js frontend via REST or WPGraphQL. Best of both worlds — familiar editor, modern frontend performance.",
      },
      {
        icon: "S",
        title: "Sanity",
        desc: "Real-time collaborative editing with GROQ queries. Portable text for rich content. Used for projects needing custom editorial workflows.",
      },
    ],
  },
  {
    id: "server-actions",
    label: "Server-Side Efficiency",
    heading: "Efficient Server Actions",
    desc: "I leverage Next.js Server Actions, edge functions, and server components to keep client bundles lean, reduce round-trips, and push logic to where it runs fastest.",
    items: [
      {
        icon: "▶",
        title: "Next.js Server Actions",
        desc: "Form mutations and data fetching without API routes. Eliminates client-server round-trips for common operations, reducing latency and bundle size.",
      },
      {
        icon: "◎",
        title: "Edge Functions",
        desc: "Vercel Edge Runtime for auth middleware, A/B testing, and geo-routing. Runs at the CDN edge — sub-10ms response times globally.",
      },
      {
        icon: "□",
        title: "React Server Components",
        desc: "Zero-JS server rendering for data-heavy pages. Database queries run on the server, only serialized data crosses the wire.",
      },
      {
        icon: "≈",
        title: "AWS Static Web Apps",
        desc: "Azure SWA and AWS Amplify for globally distributed static deployments with serverless API backends. Cost-efficient at scale.",
      },
    ],
  },
];

