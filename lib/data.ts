import AI from "@/components/AI";

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/jaspreetsinghdev/",
  email: "hi@jaspreetsingh.dev",
  github: "https://github.com/ijaspreetsinghh",
  instagram: "https://instagram.com/jaspr0789",
};

export const about = {
  name: "Jaspreet Singh",
  pronunciation: "Jus-preet",
  tagline: "Full-Stack Engineer · Next.js · Flutter · Python · DevOps · AI Systems",
  location: "Hoshiarpur, Punjab, India",
  bio: [
    "I'm Jaspreet Singh, a full-stack engineer who builds scalable systems that solve real operational problems.",
    "Over the last 7+ years, I've designed and shipped production-grade software across web, mobile, and backend - multi-tenant SaaS platforms, real-time systems, and workflow automation tools that replace manual, spreadsheet-driven processes with software that improves efficiency, visibility, and decision-making.",
    "I work end-to-end: architecture and design through development and deployment, with a focus on systems that stay clean and maintainable as they scale.",
    "I've worked across manufacturing, logistics, marketplaces, and SaaS - different industries, same principle: build something that works with the real world and doesn't break under it.",
    "I use AI-driven automation where it has a real impact - saving time, streamlining processes, and making systems smarter, not just adding AI for its own sake.",
    "Whether you're starting from scratch, improving an existing system, or need structure for complex operations, I can design and deliver something that holds up in production.",
    "Currently focused on distributed systems and deeper AI integration in production environments."
  ],
  mindset: {
    heading: "The attitude behind the code:",
    accent: "Code.",
    paragraphs: [
      "My first passion was understanding how complex systems work together - that grew into a passion for finding the shortest path from a business goal to the right technical solution.",
      "Great software is invisible. It should be so easy to use that the person using it forgets there's a machine behind it. That's the standard I hold my architecture to.",
      "Outside of that, you'll find me architecting systems, contributing to open source, or mentoring the next generation of engineers.",
    ],
  },
  experience: [
    {
      id: "looppack",
      index: "10",
      name: "LoopPack - Packaging Vendor Marketplace",
      desc: "B2B marketplace connecting packaging vendors, business customers, and certified auditors - paired with a customer portal and sustainability/emissions traceability tooling.",
      tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
      type: "Marketplace / SaaS",
      liveUrl: "https://looppack.in/",
      problem:
        "Brands sourcing sustainable packaging faced weeks of back-and-forth with vendors, no standardised way to compare certifications or capacity, and no visibility into CO2/plastic emissions across suppliers.",
      solution:
        "A marketplace that matches structured customer specifications against vetted, certified packaging vendors, with a customer portal for order tracking, proof approvals, and reorder history - plus sustainability tracking built into every transaction.",
      implementation:
        "Building a founder-led platform from the ground up: vendor vetting and matching engine, customer-facing portal for order lifecycle management, and a CO2/plastic-emission traceability layer integrated into the vendor and order data model.",
      outcome:
        "Early-stage - actively building and onboarding pilot vendors and customers.",
      futureScope:
        "AI-driven route optimisation for consolidating close-in pickups, automated insurance and compliance reporting, and hospital integration for pre-booked medical transport.",
      deployment: "Vercel · Supabase",
      cicd: "GitHub Actions → Vercel deploy",
    },
    {
      id: "proofcheck",
      index: "11",
      name: "ProofCheck - Automated Pre-Press Verification",
      desc: "Standalone software that automates pre-press artwork verification for packaging manufacturers, catching artwork errors before they reach the plate.",
      tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
      type: "AI / SaaS",
      liveUrl: "https://proofcheck.in/",
      problem:
        "Packaging manufacturers rely on manual proof-checking before plate production, where small artwork errors (text, colour, barcode, regulatory copy) slip through and become expensive once plates are cut or print runs start.",
      solution:
        "Automated pre-press verification software that checks artwork against specification before it reaches the plate - reducing costly reprints and production delays.",
      implementation:
        "Building the verification pipeline and manufacturer-facing workflow as a standalone product, independent of the LoopPack marketplace.",
      outcome:
        "Early-stage - in active development.",
      futureScope:
        "Expanding verification coverage (regulatory/compliance copy, barcode/serialisation checks) and offering it as a licensable module to manufacturers outside the LoopPack network.",
      deployment: "Vercel · Supabase",
      cicd: "GitHub Actions → Vercel deploy",
    },
    {
      company: "Confidential Client",
      url: "",
      role: "Full Stack Developer - Automation & Scalable Systems",
      period: "Jul 2024 to Present",
      location: "Baddi, India",
      bullets: [
        "Installed and implemented a multi-tenant ERP system for production manufacturing environment, inventory, workflow and reporting for multiple business units.",
        "Automated backups and cloud storage data sync pipelines using GitHub Actions, without manual work needed.",
        "Built all the systems using production-grade architecture: CI/CD pipelines, Vercel deployments, and Supabase backends",
      ],
      stack: ["Next.js", "Node.js", "Python", "Supabase", "GitHub Actions", "Docker", "Vercel", "AWS"],
    },
    {
      company: "Freelance",
      url: "https://jaspreetsingh.dev",
      role: "Full Stack Developer",
      period: "May 2021 to Present",
      location: "Hoshiarpur, India",
      bullets: [
        "Designed and deployed several mobile apps using Flutter for various industries – agriculture, logistics, services – from design to Play Store/ App Store, and shipped.",
        "Developed 'Built UrbanRoutes', a real time transport and route management system for employee and guest commuting'",
        "Developed VillageWala which is an agriculture-focused marketplace that allows users to buy feed, medicine and book appointments with vets through the app, and message them.",
        "Produced high performance marketing and product sites with Next.js and maintained good Core Web Vitals and SEO results every time.",
        "Embedded AI capabilities in clients' products: \"Improved UX and automation workflows using LLM-powered capabilities\""
      ],
      stack: ["Flutter", "Next.js", "Supabase", "Node.js", "Python", "AI APIs"],
    },
    {
      company: "Codrity Technologies",
      url: "http://codrity.com/",
      role: "Application Developer",
      period: "Jan 2021 to Aug 2021",
      location: "Punjab, India",
      bullets: [],
      stack: [],
    },
    {
      company: "Codrity Technologies",
      url: "http://codrity.com/",
      role: "Website Developer Intern",
      period: "Apr 2017 to Jun 2018",
      location: "Hoshiarpur, India",
      bullets: [],
      stack: [],
    },
  ],
  education: [
    {
      institution: "I. K. Gujral Punjab Technical University",
      degree: "MBA - Management Information Systems",
      period: "2021 to 2023",
    },
    {
      institution: "I. K. Gujral Punjab Technical University",
      degree: "B.Tech - Computer Science",
      period: "2017 to 2021",
    },
    {
      institution: "C-DAC Mohali",
      degree: "PHP Technologies - Information Technology",
      period: "2019",
    },
  ],
  certifications: [
    "JavaScript Algorithms and Data Structures - freeCodeCamp",
    "Front-End Development Libraries - freeCodeCamp",
    "Back-End Development and APIs - freeCodeCamp",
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
    desc: "AI-powered driving theory test preparation platform built for the UK market - featuring adaptive quizzes, gamification, and competitive learning mechanics.",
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

    deployment: "Cloud infrastructure - details under NDA",
    cicd: "Automated CI/CD pipeline with production deployment workflows",
  },

  {
    id: "multi-tenant-erp",
    index: "02",
    name: "Flexograpphy SaaS - Label Manufacturing",
    desc: "The multi-tenant ERP for label manufacturers, which offers real-time order management, automated production scheduling and machine load balancing, is production-ready.",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    type: "Full-Stack",
    liveUrl: "https://flexograpphy.qooperlabs.com/",
    problem:
      "Label manufacturers had multiple office locations with production orders tracked in spreadsheets, no real-time visibility into the production order status and cross-company data was not isolated.",
    solution:
      "Multi-tenant ERP, with each company and location completely separate, with production orders automatically scheduled according to current machine load (no manual dispatch required) and role-based access so that each user sees only what they're authorised to.",
    implementation:
      "Designed a multi-tenant data architecture using Row Level Security policies which provide full tenant isolation at the database level, built an automated scheduling engine that considers machine load, order priority and shift availability, and added real-time order board updates and CSV reporting.",
    outcome:
      "The client has completely replaced manual scheduling and now has real-time visibility across all locations which has minimised production delays throughout the introduction of the system from order intake to dispatch through to production.",
    futureScope:
      "Machine maintenance alerts based on usage patterns, mobile application to update order status in real time, integration with supplier systems for automatic raw material re-ordering.",
    deployment: "Vercel · Supabase",
    cicd: "GitHub Actions - lint → type-check → build → deploy",
  },
  {
    id: "traineasy",
    index: "03",
    name: "TrainEasy Web - Health & Measurements Tracker",
    desc: "Web based membership solution for monitoring body measurements, drinking fluids, meals, and communicating with a coach.",
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Node.js'],
    type: "Full-Stack",
    liveUrl: "https://traineasy.teamsouravfitness.com/",
    problem:
      "There was no centralised platform for Fitness Coaches to manage clients, track client progress over time, and communicate directly; which meant juggling spreadsheets, WhatsApp and general apps.",
    solution:
      "It is a membership-based platform where a client can record meals, water intake, and body measurements, the coach can monitor progress and share plans in-app and clients can be installed without needing to go to an app store.",
    implementation:
      "Developed custom Node.js back-end for all user, membership, and tracking data, self-hosted on VPS with Nginx reverse proxy and zero downtime automated deployment scripts.",
    outcome:
      "Client retention increased because members were able to see their progress over time, and the PWA install rate was noteworthy as members regarded it as a native app.",
    futureScope:
      "AI driven meal recommendations based on tracked consumption and objectives. Automated progress reporting to clients on a weekly basis. Wearables integration for automatic measurement synchronisation.",
    deployment: "Custom VPS - Nginx reverse proxy",
    cicd: "GitHub Actions → SSH deploy to VPS",
  },












  {
    id: "urban-route-nemt",
    index: "04",
    name: "Urban Route - NEMT Fleet Management",
    desc: "Non-Emergency Medical Transport (EMT) Cross-platform fleet management suite for Admin, Driver & Passenger apps with real-time ride sync.",
    tags: ["React Native", "TypeScript", "Supabase", "PostgreSQL"],
    type: "Mobile",
    liveUrl: "https://urbroute.com/",
    problem:
      "NEMT operators rely on phone calls for dispatch with no live tracking of NEMT drivers, no self-service booking of patients, and no automatic updates from drivers to patients - resulting in missed pickups and a poor patient experience.",
    solution:
      "Three interconnected apps – Admin (dispatch + fleet overview), Driver (trip management + navigation), Passenger (booking + live ride tracking). Rides sync in real time throughout the lifecycle.",
    implementation:
      "Wrote all three apps from a single codebase targeting Web, iOS and Android, with Supabase Realtime providing live location and trip status sync, and using adaptive update frequency (frequent when on the move, less when idle) for battery optimisation.",
    outcome:
      "Eliminated all phone-based dispatch systems entirely, passengers self booked and real-time tracking of their ride, operators had full fleet visibility and missed pickups were significantly cut down.",
    futureScope:
      "AI-driven route optimisation for consolidating close-in pickups. Automated insurance & compliance reporting. Hospital integration for pre-booked medical transport. You can deploy it in the Supabase App Store, Play Store, and Web. The two-day presentation series will be held at the SkyeDeck in Munich.The two-day presentation series will take place at Munich's SkyeDeck.",
  },
  {
    id: "traineasy-mobile",
    index: "05",
    name: "App for Fitness & Exercise - TrainEasy Mobile",
    desc: "Expert-created health and fitness plans, meal planner, exercise tracking and gym membership managing with membership-based fitness application for Android.",
    tags: ["Flutter", "Dart", "Supabase", "PostgreSQL"],
    type: "Mobile",
    liveUrl: "https://play.google.com/store/apps/details?id=com.tsf.swj.traineasy",
    problem:
      "Gym members and individual trainers used several apps to track exercise, nutrition and membership - but these had no one map, and no way to track individual progress.",
    solution:
      "A membership-based Flutter application that enables users to follow a set of workout plans made by experts, record their food intake and monitor their progress. Admins of the gym can create and manage a list of all members and assign individual plans to each member.",
    implementation:
      "Created a flexible system of workouts where preset workouts are seamlessly integrated with coach assigned custom workouts, along with membership based access control at the database level through RLS policies, and automated Play Store builds via Fastlane.",
    outcome:
      "Strong Play Store ratings, thanks to a clean, focused UX, and members tracked workouts and meals in one place for the first time, while coaches cut admin time as they managed memberships and plans right on the app.",
    futureScope:
      "Cross-platform release, AI-driven workout adjustments based on logged performance, and community challenges.",
    Installation: "Google Play Store",
    cicd: "GitHub Actions with Fastlane",
  },



  {
    id: "petspos",
    index: "06",
    name: "PetsPOS - Multi-Platform Point of Sale",
    desc: "Designed for US Pet Businesses, an AI-enhanced, multi-organisation, cross-platform (desktop, web and mobile) Point of Sale system, with stock analytics and AI powered re-order predictions.",
    tags: ["AI", "SaaS", "Cross-Platform"],
    type: "AI / SaaS",
    liveUrl: "https://petsposai.web.app/home",
    problem:
      "Owners of pet stores were operating their businesses manually, facing regular stock-outs on popular products, overstocking on slow sellers and no cross-location visibility for multi-store owners.",
    solution:
      "POS system integration that spans both sales and inventory, and reporting, on desktop, web and mobile – with AI capabilities that reveal stock-outs and reorder suggestions before they affect business.",
    implementation:
      "Single codebase for desktop, web, iOS and Android, implemented an offline-first transaction queue that synchronizes when the connection is restored - very important for the reliability of the desktop POS system, AI analytics layer analyze sales patterns to generate reorder predictions.",
    outcome:
      "For pilot stores, stockouts decreased dramatically, and for multi-store operators, they now have the ability to see inventory from all stores, for the first time, offline-first architecture ensured no lost sales during connectivity problems.",
    futureScope:
      "Suppliers integration for one-click reordering to Customer loyalty programme integrated in the POS to expansion to other specialty retail verticals.",
    deployment: "Supabase · Web · Desktop · Play Store",

    cicd: "GitHub Actions with platform-specific build targets"
  },
  {
    id: "voicify",
    index: "07",
    name: "On Device voice to text mobile app service.",
    desc: "Real-time speech-to-text mobile application; privacy-first: no audio goes off the device.",
    tags: ["Flutter", "Dart", "Google Speech-to-Text"],
    type: "Mobile",
    liveUrl: "https://play.google.com/store/apps/details?id=tech.abps.voicify&pli=1",
    problem:
      "Existing transcription apps store audio on remote servers - a privacy concern for classrooms, legal settings, and personal use. Users needed a reliable transcription tool that keeps all data local.",
    solution:
      "An app that lets you transcribe audio using on-device speech recognition and does not record or send audio, everything is processed and stored on the device.",
    implementation:
      "Minimized the UI to one screen, one purpose, and added Google's on-device recognition engine to the Flutter's speech synthesis library.",
    outcome:
      "Strong user trust as a result of positioning as privacy-focused: utilized in classrooms, legal note-taking, accessibility settings where server-based apps not acceptable.",
    futureScope:
      "Multi-language support, Export to common formats (PDF, DOCX), Offline speaker diarisation to label who said what in multi-person recordings",
    deployment: "App Store · Play Store",
    cicd: "GitHub Actions with Fastlane"
  },








  {
    id: "sanandin-infotech",
    index: "08",
    name: "Sanandin Infotech - Corporate Website",
    desc: "Performance-oriented corporate website for an IT services company based in Dehradun.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    type: "Web",
    liveUrl: "https://www.sanandinfotech.com/",
    problem:
      "The company had no web presence, making it hard for prospective customers to find or evaluate them online - leaving them to discover competitors instead."
    , solution:
      "A fast, seo optimized corporate landing page with structured data, good core web vitals and clear services and credibility communication."
    , implementation:
      "Global CDN delivery with Vercel Edge and CSS-only animations for a lean bundle. Static generation with JSON-LD structured data for SEO."
    , outcome:
      "Within weeks of launch, “client began to get inbound inquiries,” according to good Lighthouse scores in performance, accessibility, and SEO."
    , futureScope:
      "Thought leadership section of the blog, Case study pages for finished projects, Live chat integration for immediate contact with prospects."
    , deployment: "Vercel",
    cicd: "GitHub Actions → Vercel deploy"
  },
  {
    id: "vision-immigration",
    index: "09",
    name: "Vision Immigration",
    desc: "A clean and quick landing page for an Immigration Company based in Punjab, designed with the aim of turning visitors into enquiries.",
    tags: ["Next.js", "Prismic CMS", "TypeScript", "Tailwind CSS"],
    type: "Web",
    liveUrl: "https://vision-immigration.vercel.app/",
    problem:
      "Plus, the immigration company had no online presence and was losing out on potential clients who were unable to find them and confirm their credibility, and the team had to update the content without developers.",
    solution:
      "Professional landing page (no developer required for updates) with Prismic as headless CMS and webhooks automatically redeploy per publish.",
    implementation:
      "This is a near-instant static site with Prismic CMS that you can build with REST API and deploy automatically when your content changes with Vercel webhook integration.",
    outcome:
      "Content is managed by the client and continuous improvements of the site have resulted in an increase in inbound enquiry rate since launch. The site continues to appear in local searches for immigration services."
    , futureScope:
      "Multi-language support for Punjabi and Hindi. Online consultation booking integrated with the contact flow. Testimonials section with structured review schema for rich search results.",
    deployment: "Vercel · Prismic CMS",
    cicd: "GitHub Actions → Vercel deploy on content publish",

  },
];

export const infraItems = [
  {
    label: "Deployment",
    value: "Vercel · VPS (Nginx) · Supabase",
    detail: "Zero downtime deploy, edge function, managed Postgres, custom architecture"
  },
  {
    label: "CI/CD",
    value: "GitHub Actions",
    detail: "Automated lint → type-check → build → deploy pipeline to be run on every push."
  },
  {
    label: "Automation",
    value: "Webhooks · Cron jobs · Realtime subscriptions",
    detail: "Auto-scheduling, background sync, Supabase Realtime for live data",
  },
  {
    label: "Observability",
    value: "Error Tracking · Logs · Uptime · Alerts",
    detail: "Full observability stack: error tracking with source maps, structured logging, uptime checking, and real-time alerts - every production system is instrumented from day one",
  },
  {
    label: "Security",
    value: "Row Level Security · Bot protection · RBAC",
    detail: "Postgres RLS for tenant isolation, permission based access control, bot protection on public endpoints"
  },
];

export const aiItems = [
  {
    name: "OpenAI API",
    desc: "Content generation production integrations, Quiz creation production integrations, Adaptive learning system production integrations."
  },
  {
    name: "Prompt Engineering",
    desc: "Accurate prompt templates with versioning, confidence scores, and accuracy checks for the AI-generated content."
  },
  {
    name: "AI Analytics",
    desc: "Stock trend analysis, reorder predictions, sales pattern recognition in production POS systems"
  },
  {
    name: "On-Device AI",
    desc: "An API for real-time transcription in mobile applications that doesn't require a server, and is privacy oriented",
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
    desc: "Traditionally, it would take a team of people days to write a piece of code, and I write a piece of code in hours, using AI to complement the entire development cycle, not just for code completion.",
    items: [
      {
        icon: "⌘",
        title: "AI-Assisted Development",
        desc: "Generates, refactors and reviews code in realtime, saves 60-70% boilerplate code and identifies bugs before they ship."
      },
      {
        icon: "◈",
        title: "Efficient API Token Usage",
        desc: "Optimized prompt caching, model routing (GPT-4o vs GPT-4o-mini), and streaming responses to reduce costs by up to 80% compared to GPT-4 API usage, all while maintaining quality."
      },
      {
        icon: "⬡",
        title: "LLM Integration in Production",
        desc: "Real products that use OpenAI, Gemini, and Anthropic APIs: quiz generation, content pipelines, NL-to-SQL, and intelligent automation workflows.",
      },
      {
        icon: "→",
        title: "AI-Powered Architecture Planning",
        desc: "Generate a rapid prototype of system designs, ERD, audit security posture and technical documentation using AI, in an instant that would otherwise take weeks to get done.",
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
        desc: "Sentry, Bugsnag, and custom webhook alerts. Source-mapped stack traces, release tracking, and alert rules that page on critical errors - not noise.",
      },
      {
        icon: "↑",
        title: "Uptime Monitoring",
        desc: "Automated uptime checks (BetterUptime, UptimeRobot) with instant Slack/email alerts on downtime. SLA tracking and incident response workflows built in.",
      },
      {
        icon: "≡",
        title: "Structured Logging",
        desc: "JSON-structured request logs, slow query detection, and audit trails. Queryable logs via Logtail, Axiom, or Cloudwatch - not just terminal noise.",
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
    desc: "I build content-driven sites with headless CMS platforms that give clients full editorial control without touching code - and give developers clean APIs.",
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
        desc: "WP as a backend CMS with Next.js frontend via REST or WPGraphQL. Best of both worlds - familiar editor, modern frontend performance.",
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
        desc: "Vercel Edge Runtime for auth middleware, A/B testing, and geo-routing. Runs at the CDN edge - sub-10ms response times globally.",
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

