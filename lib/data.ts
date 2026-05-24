export const SOCIAL_LINKS = {
  linkedin:  "https://www.linkedin.com/in/jaspreetsinghdev/",
  email:     "hi@jaspreetsingh.dev",
  github:    "https://github.com/ijaspreetsinghh",
  instagram: "https://instagram.com/jaspr0789",
};

export const about = {
  name: "Jaspreet Singh",
  pronunciation: "Jus-preet",
  tagline: "Full-Stack Engineer · Next.js · Flutter · Python · DevOps · AI Systems",
  location: "Hoshiarpur, Punjab, India",
  bio:[
  "I’m Jaspreet Singh, a full-stack engineer focused on building scalable systems that solve real operational problems.",
  
  "Over the past 6+ years, I’ve designed and shipped production-grade software across web, mobile, and backend — including multi-tenant SaaS platforms, real-time systems, and workflow automation tools. My work has replaced manual, spreadsheet-driven operations with reliable systems that improve efficiency, visibility, and decision-making.",
  
  "I work end-to-end — from system design and architecture to development and deployment — with a focus on building software that is clean, maintainable, and built to scale.",
  
  "While I’ve worked across domains like manufacturing, logistics, marketplaces, and SaaS, the core remains the same: designing systems that handle real-world complexity without breaking.",
  
  "I also integrate AI-driven automation where it adds real value — reducing manual effort, improving workflows, and enabling smarter systems.",
  
  "If you’re looking to build a system from scratch, improve an existing one, or bring structure to complex operations, I can help design and deliver a solution that works reliably in production.",
  
  "Currently exploring distributed systems and deeper AI integration in production environments."
],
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
  id: "uk-driving-saas",
  index: "01",
  name: "UK-Based Driving Theory Test SaaS Platform",
  desc: "AI-powered driving theory test preparation platform built for the UK market — featuring adaptive quizzes, gamification, and competitive learning mechanics.",
  tags: ["Next.js", "TypeScript", "OpenAI API", "Tailwind CSS"],
  type: "AI / SaaS",
  liveUrl: "Under NDA",
  problem:
    "Learner drivers in the UK often struggle with repetitive and outdated theory test preparation methods. Most existing platforms rely on static question banks with minimal engagement or personalised learning paths, leading to reduced retention and inconsistent pass rates.",

  solution:
    "Developed an AI-powered learning platform that dynamically generates contextual driving theory questions aligned with UK Highway Code standards. The system adapts quiz difficulty based on user performance and introduces gamified engagement through streaks, achievements, and public leaderboards.",

  implementation:
    "Built a scalable full-stack application using Next.js and TypeScript with an AI-driven content pipeline powered by OpenAI APIs. Implemented validation and confidence-scoring layers to review AI-generated content before publication. Designed gamification systems including rankings, streak tracking, badges, and adaptive learning flows to improve user retention.",

  outcome:
    "Increased daily engagement and returning user activity through competitive leaderboard mechanics and personalised quiz experiences. Users actively participating in gamified learning flows demonstrated significantly higher consistency and improved mock test performance.",

  futureScope:
    "Planned expansion into additional regions including EU driving theory systems and US DMV preparation. Future roadmap includes AI-driven weak-area detection, personalised revision plans, and predictive readiness scoring.",

  deployment: "Cloud infrastructure — details under NDA",
  cicd: "Automated CI/CD pipeline with production deployment workflows",
},
  {
    id: "multi-tenant-erp",
    index: "02",
    name: "Multi-Tenant ERP — Label Manufacturing",
    desc: "Production-grade multi-tenant ERP for label manufacturers — real-time order management, automated production scheduling, and machine load balancing.",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    type: "Full-Stack",
    liveUrl: "https://www.marksgroup.app/",
    problem:
      "Label manufacturers operating across multiple locations tracked production orders in spreadsheets. Machine scheduling was manual, there was no real-time visibility into order status, and cross-company data was not isolated.",
    solution:
      "A multi-tenant ERP where each company and location is fully isolated. Production orders are auto-scheduled based on current machine load — no manual dispatch needed. Role-based access ensures each user sees only what they're authorised to.",
    implementation:
      "Designed a multi-tenant data architecture with Row Level Security policies ensuring complete tenant isolation at the database level. Built an automated scheduling engine that accounts for machine load, order priority, and shift availability. Added real-time order board updates and CSV reporting.",
    outcome:
      "Eliminated manual scheduling entirely for the client. Real-time visibility across locations reduced production delays. The system now handles the full order lifecycle from intake to dispatch without human intervention.",
    futureScope:
      "Predictive machine maintenance alerts based on usage patterns. Mobile app for floor operators to update order status in real time. Integration with supplier systems for automated raw material reordering.",
    deployment: "Vercel · Supabase",
    cicd: "GitHub Actions — lint → type-check → build → deploy",
  },
  {
    id: "traineasy",
    index: "03",
    name: "TrainEasy Web — Health & Measurements Tracker",
    desc: "Membership-based web platform for tracking body measurements, water intake, meals, and connecting with a coach.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Node.js"],
    type: "Full-Stack",
    liveUrl: "https://traineasy.teamsouravfitness.com/",
    problem:
      "Fitness coaches had no unified platform to manage client memberships, track progress over time, and communicate directly — they were juggling spreadsheets, WhatsApp, and generic apps.",
    solution:
      "A membership-based platform where clients track meals, water intake, and body measurements. Coaches can view client progress, assign plans, and communicate in-app. Built as a PWA for installability without an app store.",
    implementation:
      "Built a custom Node.js backend with PostgreSQL for all user, membership, and tracking data. Self-hosted on a VPS with Nginx reverse proxy and automated deployment scripts for zero-downtime updates. Membership gating enforced at the API layer.",
    outcome:
      "Coaches moved entirely off spreadsheets. Client retention improved as members could visually track their progress over time. The PWA install rate was high — users treated it like a native app.",
    futureScope:
      "AI-powered meal suggestions based on tracked intake and goals. Automated progress reports sent to clients weekly. Integration with wearables for automatic measurement sync.",
    deployment: "Custom VPS — Nginx reverse proxy",
    cicd: "GitHub Actions → SSH deploy to VPS",
  },
  {
    id: "urban-route-nemt",
    index: "04",
    name: "Urban Route — NEMT Fleet Management",
    desc: "Cross-platform fleet management suite for Non-Emergency Medical Transport — Admin, Driver, and Passenger apps with real-time ride sync.",
    tags: ["Flutter", "Dart", "Supabase", "Google Maps API"],
    type: "Mobile",
    liveUrl: "https://urbroute.com/",
    problem:
      "NEMT operators dispatched rides via phone calls with no real-time driver tracking, no passenger self-service booking, and no live sync between drivers and passengers — leading to missed pickups and poor patient experience.",
    solution:
      "Three interconnected apps — Admin (dispatch + fleet overview), Driver (trip management + navigation), Passenger (booking + live ride tracking). Rides sync in real time throughout the trip lifecycle.",
    implementation:
      "Built all three apps from a single Flutter codebase targeting Web, iOS, and Android. Used Supabase Realtime for live location and trip status sync. Implemented adaptive update frequency — high during active trips, sparse when idle — to preserve battery life.",
    outcome:
      "Eliminated phone-based dispatch entirely. Passengers could self-book and track their ride in real time. Operators gained full fleet visibility and reduced missed pickups significantly.",
    futureScope:
      "AI-powered route optimisation to batch nearby pickups. Automated insurance and compliance reporting. Integration with hospital scheduling systems for pre-booked medical transport.",
    deployment: "Supabase · App Store · Play Store · Web",
    cicd: "GitHub Actions with Fastlane for automated iOS and Android builds",
  },
  {
    id: "traineasy-mobile",
    index: "05",
    name: "TrainEasy Mobile — Fitness & Exercise App",
    desc: "Membership-based fitness app on Android — expert-designed workout plans, meal planner, exercise tracking, and gym membership management.",
    tags: ["Flutter", "Dart", "Supabase", "PostgreSQL"],
    type: "Mobile",
    liveUrl: "https://play.google.com/store/apps/details?id=com.tsf.swj.traineasy",
    problem:
      "Gym-goers and solo trainers juggled multiple apps for workouts, meals, and membership — with no unified progress view and no way for coaches to assign personalised plans.",
    solution:
      "A membership-based Flutter app where users follow expert-designed exercise plans, log meals, and track progress. Gym admins manage memberships and assign custom plans to members.",
    implementation:
      "Built a flexible workout plan system supporting both preset plans and coach-assigned custom plans. Membership-based access control enforced at the database layer via RLS policies. Automated Play Store builds via Fastlane.",
    outcome:
      "Members tracked workouts and meals in one place for the first time. Coaches reduced admin time by managing memberships and plans in-app. Strong Play Store ratings driven by the clean, focused UX.",
    futureScope:
      "Cross-Platform release. AI-generated workout adjustments based on logged performance. Social features — workout sharing and community challenges.",
    deployment: "Google Play Store",
    cicd: "GitHub Actions with Fastlane",
  },
  {
    id: "petspos",
    index: "06",
    name: "PetsPOS — Multi-Platform Point of Sale",
    desc: "AI-enhanced POS system for US pet businesses — multi-organisation, cross-platform (desktop, web, mobile), with stock analytics and AI-powered reorder predictions.",
    tags: ["Flutter", "Dart", "Supabase", "AI Analytics"],
    type: "AI / SaaS",
    liveUrl: "https://petsposai.web.app/home",
    problem:
      "Pet store owners managed inventory manually — frequent stockouts on popular items, overstock on slow movers, and no cross-location visibility for multi-store operators.",
    solution:
      "A full POS system covering sales, inventory, and reporting across desktop, web, and mobile. AI-powered stock analytics surface reorder predictions and stockout alerts before they become a problem.",
    implementation:
      "Single Flutter codebase targeting desktop, web, iOS, and Android. Implemented an offline-first transaction queue that syncs when connectivity is restored — critical for desktop POS reliability. AI analytics layer analyses sales patterns to generate reorder predictions.",
    outcome:
      "Stockouts reduced significantly for pilot stores. Multi-store operators gained cross-location inventory visibility for the first time. The offline-first architecture meant zero lost sales during connectivity issues.",
    futureScope:
      "Supplier integration for one-click reordering. Customer loyalty programme built into the POS. Expansion beyond pet stores to other specialty retail verticals.",
    deployment: "Supabase · Web · Desktop · App Store · Play Store",
    cicd: "GitHub Actions with platform-specific build targets",
  },
  {
    id: "voicify",
    index: "07",
    name: "Voicify — Speech to Text Mobile App",
    desc: "Privacy-first mobile app that converts speech to text in real time — no audio ever leaves the device.",
    tags: ["Flutter", "Dart", "On-Device AI", "Google APIs"],
    type: "Mobile",
    liveUrl: "https://play.google.com/store/apps/details?id=tech.abps.voicify&pli=1",
    problem:
      "Existing transcription apps store audio on remote servers — a privacy concern for classrooms, legal settings, and personal use. Users needed a reliable transcription tool that keeps all data local.",
    solution:
      "A Flutter app using on-device speech recognition for real-time transcription. No audio is recorded or transmitted — all processing and storage happens on the device.",
    implementation:
      "Integrated Flutter's speech synthesis library backed by Google's on-device recognition engine. Added confidence indicators in the UI so users know when to re-speak a phrase. Kept the UI minimal and focused — one screen, one purpose.",
    outcome:
      "Strong user trust driven by the privacy-first positioning. Used in classrooms, legal note-taking, and accessibility contexts where server-based apps were not acceptable.",
    futureScope:
      "Multi-language support. Export to common formats (PDF, DOCX). Offline speaker diarisation to label who said what in multi-person recordings.",
    deployment: "App Store · Play Store",
    cicd: "GitHub Actions with Fastlane",
  },
  {
    id: "sanandin-infotech",
    index: "08",
    name: "Sanandin Infotech — Corporate Website",
    desc: "Performance-focused corporate website for an IT services company based in Dehradun.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    type: "Web",
    liveUrl: "https://www.sanandinfotech.com/",
    problem:
      "The company had no web presence — losing potential clients to competitors with polished, discoverable sites. No way for prospects to find or evaluate them online.",
    solution:
      "A fast, SEO-optimised corporate landing page with structured data, strong Core Web Vitals, and a clean design that communicates services and credibility clearly.",
    implementation:
      "Next.js static generation with JSON-LD structured data for SEO. CSS-only animations to keep the bundle lean. Deployed to Vercel Edge for global CDN delivery.",
    outcome:
      "Client started receiving inbound enquiries within weeks of launch. Strong Lighthouse scores across performance, SEO, and accessibility.",
    futureScope:
      "Blog section for thought leadership content. Case study pages for completed projects. Live chat integration for instant prospect engagement.",
    deployment: "Vercel",
    cicd: "GitHub Actions → Vercel deploy",
  },
  {
    id: "vision-immigration",
    index: "09",
    name: "Vision Immigration — Agency Landing Page",
    desc: "Clean, fast landing page for an immigration firm based in Punjab — built to convert visitors into enquiries.",
    tags: ["Next.js", "Prismic CMS", "TypeScript", "Tailwind CSS"],
    type: "Web",
    liveUrl: "https://vision-immigration.vercel.app/",
    problem:
      "The immigration firm had no online presence and was losing potential clients who couldn't find them or verify their credibility. The team also needed to update content without developer involvement.",
    solution:
      "A professional landing page with Prismic as a headless CMS so the client controls all content. Webhooks trigger automatic redeployment on every content publish — no developer needed for updates.",
    implementation:
      "Next.js static site with Prismic CMS via REST API. ISR for near-instant content updates without full rebuilds. Vercel webhook integration for automatic deploys on content changes.",
    outcome:
      "Client independently manages all content updates. Inbound enquiry rate increased after launch. The site consistently ranks for local immigration service searches.",
    futureScope:
      "Multi-language support for Punjabi and Hindi. Online consultation booking integrated with the contact flow. Testimonials section with structured review schema for rich search results.",
    deployment: "Vercel + Prismic webhooks",
    cicd: "Prismic webhook → Vercel deploy hook",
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

