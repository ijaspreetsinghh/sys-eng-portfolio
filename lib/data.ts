import { YEARS, PROJECTS } from "@/lib/site-stats";
// ─────────────────────────────────────────────
// SOCIAL + CONTACT
// ─────────────────────────────────────────────
export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/jaspreetsinghdev/",
  // Clients open this profile section and use "Recommend" to write one.
  linkedinRecommend: "https://www.linkedin.com/in/jaspreetsinghdev/details/recommendations/",
  email: "hi@jaspreetsingh.dev",
  github: "https://github.com/ijaspreetsinghh",
  instagram: "https://instagram.com/jaspr0789",
};

// ─────────────────────────────────────────────
// REACH — countries with delivered client work (open to clients anywhere)
// ─────────────────────────────────────────────
export const COUNTRIES_SERVED = ["United Kingdom", "United States", "India", "Canada"] as const;
export const COUNTRIES_SHORT = "UK · USA · India · Canada";

// ─────────────────────────────────────────────
// STUDIO / COMPANY
// ─────────────────────────────────────────────
export const studio = {
  name: "Qooper Labs",
  tagline: "Custom Software Studio",
  description:
    "Qooper Labs is a custom software studio founded by Jaspreet Singh. We design, build, and run web apps, mobile apps, SaaS platforms, ERP systems, and AI-powered tools for businesses that have outgrown spreadsheets and off-the-shelf software.",
  extendedDescription: [
    "Most growing businesses hit the same wall: operations run on spreadsheets, email threads, and tools that were never built for how the business actually works. Off-the-shelf software forces the business to bend around it.",
    "Qooper Labs builds software around the business instead. We start with the workflow, design the architecture to scale, ship in stages, and stay on after launch to maintain and extend what we built.",
    "We also build and operate our own products, including LoopPack, ProofCheck, and Ink Kitchen for the packaging industry. They are the proof that we can take a system from idea to production and keep it running.",
  ],
  url: "https://qooperlabs.com",
  looppackUrl: "https://looppack.in",
  proofcheckUrl: "https://proofcheck.in",
  portfolioUrl: "https://flexograpphy.qooperlabs.com/",
};

// ─────────────────────────────────────────────
// ABOUT
// ─────────────────────────────────────────────
export const about = {
  name: "Jaspreet Singh",
  pronunciation: "Jus-preet",
  title: "AI Engineer · Full-Stack Developer · Founder",
  tagline: "AI Engineer · LLM Integration · AI Workflows · Python · Next.js · Flutter",
  location: "Hoshiarpur, Punjab, India",
  bio: [
    "I'm Jaspreet Singh — an AI Engineer with a full-stack foundation. I build AI features that work in production: assistants grounded in real business data, LLM-backed workflows, and AI inside web, mobile and SaaS products.",
    `Over ${YEARS} years I've delivered ${PROJECTS} projects for clients in the UK, USA, India and Canada — multi-tenant SaaS platforms, ERP systems, real-time fleet management, fitness platforms, AI-powered applications and business automation, across web, mobile and backend.`,
    "That full-stack background is why my AI work holds up. Shipping AI is mostly engineering: grounding answers in the right data, structuring outputs, controlling cost, handling failures, and designing an interface people actually trust.",
    "I also take over partially built AI products — prototypes and MVPs that work in a demo but break with real users — and make them stable: predictable model costs without billing spikes, reliable responses, and a user experience that feels finished.",
    "I've built systems for manufacturing, logistics, fitness, immigration, and retail — different industries, same principle: understand the business problem first, then decide where AI genuinely helps.",
    "I founded Qooper Labs, a custom software studio that builds web, mobile, SaaS, ERP and AI systems for businesses. Under it I also run my own products for the packaging industry: LoopPack (a B2B marketplace connecting customers, manufacturers, and auditors), ProofCheck (automated pre-press artwork verification), and Ink Kitchen (ink and waste management software).",
    "If you're a recruiter or engineering team hiring an AI Engineer: I'm also open to the right remote AI Engineer role.",
    "If you're a business that wants AI in its product or operations, or needs a half-built AI product finished properly: I can take it from concept to production.",
  ],
  mindset: {
    heading: "Software people can ",
    accent: "trust.",
    paragraphs: [
      "Great software is invisible: people get their work done and forget there's a machine behind it. Getting there takes discipline more than cleverness. These are the rules I build by, whether the project uses AI or not.",
    ],
    principles: [
      {
        title: "Production is the only demo that counts",
        desc: "If it only works in a demo, it isn't done. Everything I ship has monitoring, limits and a fallback from day one.",
      },
      {
        title: "AI is a means, not the product",
        desc: "I start with the business problem and use AI only where it clearly beats a simpler solution.",
      },
      {
        title: "Every request has a cost",
        desc: "Tokens, latency and support time are budgets. I design them in, so growth never arrives as a surprise bill.",
      },
      {
        title: "Trust is a feature",
        desc: "Grounded answers, honest limits and clear errors are what make people rely on software.",
      },
      {
        title: "Own the outcome",
        desc: "One accountable engineer from architecture to launch and beyond. No hand-offs, no excuses.",
      },
    ],
  },
  experience: [
    {
      company: "LoopPack - Packaging Vendor Marketplace",
      url: "https://looppack.in/",
      role: "Founder & Full Stack Engineer",
      period: "2026 to Present",
      location: "Remote",
      bullets: [
        "Building a B2B marketplace connecting packaging vendors, business customers, and certified auditors — paired with a customer portal and sustainability/emissions traceability tooling.",
        "Designed the vendor vetting and matching engine against structured customer specifications, with a customer portal for order tracking, proof approvals, and reorder history.",
        "Integrated CO2/plastic-emission traceability into the vendor and order data model. Early-stage — actively onboarding pilot vendors and customers.",
      ],
      stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    },
    {
      company: "ProofCheck - Automated Pre-Press Verification",
      url: "https://proofcheck.in/",
      role: "Founder & Full Stack Engineer",
      period: "2026 to Present",
      location: "Remote",
      bullets: [
        "Building standalone software that automates pre-press artwork verification for packaging manufacturers, catching artwork errors before they reach the plate.",
        "Designed the verification pipeline and manufacturer-facing workflow as a standalone product, independent of the LoopPack marketplace.",
        "Targeting text, colour, barcode, and regulatory copy checks — reducing costly reprints and production delays. Early-stage — in active development.",
      ],
      stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    },
    {
      company: "Confidential Client",
      url: "",
      role: "Full Stack Developer — Automation & Scalable Systems",
      period: "Jul 2024 to Present",
      location: "Baddi, India",
      bullets: [
        "Installed and implemented a multi-tenant ERP system for production manufacturing environment, inventory, workflow and reporting for multiple business units.",
        "Automated backups and cloud storage data sync pipelines using GitHub Actions, without manual work needed.",
        "Built all systems using production-grade architecture: CI/CD pipelines, Vercel deployments, and Supabase backends.",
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
        "Designed and deployed several mobile apps using Flutter for various industries — agriculture, logistics, services — from design to Play Store / App Store.",
        "Developed UrbanRoutes, a real-time transport and route management system for employee and guest commuting.",
        "Developed VillageWala, an agriculture-focused marketplace for buying feed, medicine and booking appointments with vets.",
        "Produced high-performance marketing and product sites with Next.js, maintaining strong Core Web Vitals and SEO results.",
        "Embedded AI capabilities into clients' products, improving UX and automating workflows using LLM-powered capabilities.",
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
      degree: "MBA — Management Information Systems",
      period: "2021 to 2023",
    },
    {
      institution: "I. K. Gujral Punjab Technical University",
      degree: "B.Tech — Computer Science",
      period: "2017 to 2021",
    },
    {
      institution: "C-DAC Mohali",
      degree: "PHP Technologies — Information Technology",
      period: "2019",
    },
  ],
  // Spoken languages. Edit to match your real proficiency.
  languages: [
    { name: "English", level: "Professional working proficiency" },
    { name: "Hindi", level: "Native" },
    { name: "Punjabi", level: "Native" },
  ],
  certifications: [
    "JavaScript Algorithms and Data Structures — freeCodeCamp",
    "Front-End Development Libraries — freeCodeCamp",
    "Back-End Development and APIs — freeCodeCamp",
  ],
};

// ─────────────────────────────────────────────
// CREDIBILITY STATS
// ─────────────────────────────────────────────
export const credibilityStats = [
  { value: PROJECTS, label: "Projects delivered" },
  { value: YEARS, label: "Years building production software" },
  { value: "AI-first", label: "Across web, mobile & SaaS" },
  { value: `${COUNTRIES_SERVED.length} countries`, label: "UK · USA · India · Canada — open to all" },
];

// ─────────────────────────────────────────────
// PROJECTS
// ─────────────────────────────────────────────
export const projects = [
  {
    id: "looppack",
    index: "00",
    name: "LoopPack — Packaging Enterprise Network",
    desc: "Full B2B enterprise network for the packaging industry — connecting customers, manufacturers, and auditors on a single platform with marketplace, procurement, compliance, and sustainability tooling.",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    type: "SaaS",
    liveUrl: "https://looppack.in",
    problem:
      "The packaging industry operates in silos — customers, manufacturers, and auditors manage procurement, compliance, and production across disconnected spreadsheets, email threads, and paper-based sign-off processes. There is no single platform that connects all parties or automates the manual workflows between them.",
    solution:
      "LoopPack is a full enterprise network for the packaging industry. Customers discover and order from verified manufacturers, manufacturers manage production and compliance workflows, and auditors run digital certification processes — all on one platform. Paired with a suite of productivity tools (ProofCheck, Ink Kitchen) that automate manual work at every layer of the supply chain.",
    implementation:
      "Architecting a multi-sided marketplace with separate portals for customers, manufacturers, and auditors. Built vendor vetting and matching engine against structured customer specifications. Customer portal for order tracking, proof approvals, and reorder history. Sustainability and compliance tooling including CO2/plastic emission traceability and a digital audit platform to replace paper-based documentation. CI/CD with GitHub Actions, Supabase backend with Row Level Security for party isolation.",
    outcome:
      "Early-stage — actively onboarding pilot vendors and customers. Platform replaces fragmented procurement and compliance workflows with a structured, automated system across all three parties in the packaging supply chain.",
    futureScope:
      "Full marketplace launch with verified manufacturer network. Automated compliance reporting and audit trails. Integration with ProofCheck and Ink Kitchen for end-to-end manufacturing automation. Emissions traceability for sustainability reporting.",
    deployment: "Vercel · Supabase",
    cicd: "GitHub Actions — lint → type-check → build → deploy",
    businessValue: "Replaces fragmented, manual packaging procurement and compliance with a structured platform connecting all parties in the supply chain.",
    role: "Founder & sole architect and developer",
  },
  {
    id: "proofcheck",
    index: "00b",
    name: "ProofCheck — Automated Pre-Press Verification",
    desc: "Standalone software that automates pre-press artwork verification for packaging manufacturers — catching text, colour, barcode, and regulatory copy errors before they reach the plate.",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    type: "AI / SaaS",
    liveUrl: "https://proofcheck.in",
    problem:
      "Packaging manufacturers manually verify artwork proofs before sending to print — a time-consuming, error-prone process. Mistakes caught late in production (wrong barcode, incorrect regulatory text, colour mismatch) result in costly reprints, production delays, and compliance failures.",
    solution:
      "ProofCheck automates the pre-press verification pipeline — checking artwork for text accuracy, colour consistency, barcode validity, and regulatory copy compliance before the plate is made. Manufacturers get a structured verification workflow that catches errors early, not after printing.",
    implementation:
      "Designed the verification pipeline and manufacturer-facing workflow as a standalone product, independent of the LoopPack marketplace but designed to integrate with it. Targeting automated checks across text, colour, barcode, and regulatory copy. Built on Next.js and Supabase with an AI-assisted verification layer.",
    outcome:
      "Early-stage — in active development. Reduces costly reprints and production delays by shifting error detection from post-print to pre-plate.",
    futureScope:
      "Full AI-powered visual diff and regulatory copy compliance checking. Integration with LoopPack's order and proof approval workflow. Multi-format support (PDF, AI, EPS). Audit trail and compliance documentation generation.",
    deployment: "Vercel · Supabase",
    cicd: "GitHub Actions — lint → type-check → build → deploy",
    businessValue: "Eliminates costly packaging reprints by automating artwork verification before production begins.",
    role: "Founder & sole architect and developer",
  },
  {
    id: "gateflow",
    index: "00c",
    name: "GateFlow — Corporate Gate Management",
    desc: "Gate management and security operations platform for multi-gate industrial sites: online visitor entry, live tracking of people, vehicles and material, and emergency evacuation muster, all from one console.",
    tags: ["Gate Management", "Live Tracking", "Multi-site SaaS", "Role-based access"],
    type: "SaaS",
    liveUrl: "https://gateflow.looppack.in/",
    problem:
      "At a corporate or factory gate, entry is usually handled by paper registers, phone calls and guesswork. Security cannot say who is on site right now, hosts approve visitors informally, vehicles and material move in and out without a clear record, and during an emergency nobody has a reliable list of who still needs to be accounted for.",
    solution:
      "GateFlow moves everything that happens at the gate online. Visitors and employees are logged and approved digitally, people, vehicles and material are tracked live across every gate, and an emergency muster view shows who is inside so evacuation can be accounted for quickly.",
    implementation:
      "A live operations dashboard for each plant with daily visitor, approval, asset-movement and incident summaries, and a live-occupancy view per gate station. Modules cover visitors, employees, vehicles, drivers and contractors, inward and outward material, returnable goods, gate passes, courier and parcels, host and department approvals, a security watchlist, lost and found, and a gate console for the guard on duty. Built multi-site, with separate plants and gates, and role-based access for company admins, plant admins and gate officers.",
    futureScope:
      "More automation at the gate, such as pre-registered visitor passes and deeper reporting across plants and shifts.",
    businessValue: "Replaces paper registers and phone-based gate control with one online system for entry, live tracking and emergency evacuation across a site's gates.",
    role: "Sole architect and developer",
  },
  {
    id: "bookdrive",
    index: "01",
    name: "BookDrive — AI-Driven CRM for Driving Instructors",
    desc: "AI-powered CRM and theory-test preparation platform for UK driving instructors — intelligent scheduling, automated reminders, adaptive quizzes, and gamification built on OpenAI GPT-4.",
    tags: ["Next.js", "TypeScript", "OpenAI API", "Tailwind CSS"],
    type: "AI / SaaS",
    liveUrl: "https://bookdrive.io",
    problem:
      "UK driving instructors managed scheduling, student communication, and theory-test preparation across separate disconnected tools — no single platform combined CRM, reminders, and intelligent learning support.",
    solution:
      "Built an AI-powered CRM that combines smart scheduling, automated reminders, and a gamified theory-test preparation module using OpenAI GPT-4 — giving instructors and students one unified platform.",
    implementation:
      "Built on Next.js and TypeScript with an AI-driven content pipeline powered by OpenAI GPT-4. Implemented confidence-scoring validation layers for AI-generated content. Designed gamification systems including streaks, badges, leaderboards, and adaptive quiz difficulty based on student performance.",
    outcome:
      "Session frequency and pass rates went up after the gamified learning flows launched, and students practised more consistently.",
    futureScope:
      "Planned expansion into EU driving theory systems and US DMV preparation. Roadmap includes AI-driven weak-area detection, personalised revision plans, and predictive readiness scoring.",
    deployment: "Vercel · Supabase",
    cicd: "GitHub Actions — lint → type-check → build → deploy",
    businessValue: "Replaced disconnected scheduling and learning tools with a single AI-powered platform, directly improving student pass rates and instructor operational efficiency.",
    role: "Sole architect and developer",
  },
  {
    id: "site-assistant",
    index: "01b",
    name: "Portfolio AI Assistant — Grounded and Cost-Capped",
    desc: "The AI assistant on this website. It answers only from the site's own content, validates every link it returns, and caps every request. A live, inspectable example of how I build production AI.",
    tags: ["Next.js", "TypeScript", "Gemini API", "Cloudflare Turnstile"],
    type: "AI",
    liveUrl: "https://jaspreetsingh.dev",
    problem:
      "Visitors with a business problem rarely know which service or case study fits, and a generic chatbot would invent answers about pricing, clients and availability.",
    solution:
      "A site assistant grounded only in this website's own content. It points to the relevant service and case study, drafts a project brief that pre-fills the contact form, and declines what it cannot support.",
    implementation:
      "A Next.js API route builds a system prompt from the site's data, calls the Gemini API with a JSON response schema, and validates the output (link allow-list, length caps) before it reaches the page. Rate limits, input caps, a Turnstile check and a fixed output-token ceiling keep cost predictable. Booking requests are handled locally without a model call.",
    outcome:
      "Live on this website. Every answer comes from site content, every link is checked against real pages, and each request is capped on input, output and time. The deep dive below shows the architecture and the controls.",
    futureScope:
      "An automated evaluation set that runs on every change, a shared rate-limit store for strict limits across server instances, and retrieval if the knowledge base outgrows the prompt.",
    deployment: "Vercel",
    cicd: "Git push to Vercel: lint, type-check, build, deploy",
    businessValue: "Turns a visitor's question into a draft project brief, at a capped and predictable cost per request.",
    role: "Sole architect and developer",
  },  {
    id: "multi-tenant-erp",
    index: "02",
    name: "Flexography — Label Manufacturing ERP",
    desc: "Multi-tenant ERP for label manufacturers with real-time order management, automated production scheduling, and machine load balancing.",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    type: "ERP / SaaS",
    liveUrl: "https://flexograpphy.qooperlabs.com/",
    problem:
      "A label manufacturing business had multiple office locations with production orders tracked in spreadsheets, no real-time visibility into order status, and no way to isolate data between business units.",
    solution:
      "Multi-tenant ERP with complete company and location isolation, automatic production scheduling based on current machine load (no manual dispatch needed), and role-based access control so each user sees only what they're authorised for.",
    implementation:
      "Designed a multi-tenant data architecture using Row Level Security policies which provide full tenant isolation at the database level. Built an automated scheduling engine that considers machine load, order priority and shift availability. Added real-time order board updates and CSV reporting.",
    outcome:
      "The client completely replaced manual scheduling and now has real-time visibility across all locations — minimising production delays from order intake through dispatch.",
    futureScope:
      "Machine maintenance alerts based on usage patterns, mobile application for real-time order status updates, integration with supplier systems for automatic raw material reordering.",
    deployment: "Vercel · Supabase",
    cicd: "GitHub Actions — lint → type-check → build → deploy",
    businessValue: "Replaced spreadsheet-based production management across multiple locations with automated scheduling and real-time visibility.",
    role: "Sole architect and developer",
  },
  {
    id: "traineasy",
    index: "03",
    name: "TrainEasy — Fitness Coaching Platform",
    desc: "Web-based membership platform for fitness coaches to manage clients, track progress, and communicate — with PWA support.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Node.js"],
    type: "SaaS",
    liveUrl: "https://traineasy.teamsouravfitness.com/",
    problem:
      "Fitness coaches had no centralised platform to manage clients, track client progress over time, or communicate — forcing them to juggle spreadsheets, WhatsApp, and generic apps.",
    solution:
      "A membership-based platform where clients can record meals, water intake, and body measurements, coaches can monitor progress and share plans in-app, and the whole thing installs on mobile as a PWA without needing an app store.",
    implementation:
      "Custom Node.js backend for all user, membership, and tracking data. Self-hosted on VPS with Nginx reverse proxy and zero-downtime automated deployment scripts.",
    outcome:
      "Client retention increased because members could see their progress over time. Many members installed the PWA and used it like a native app.",
    futureScope:
      "AI-driven meal recommendations based on tracked consumption and objectives. Automated weekly progress reports to clients. Wearables integration for automatic measurement sync.",
    deployment: "Custom VPS — Nginx reverse proxy",
    cicd: "GitHub Actions → SSH deploy to VPS",
    businessValue: "Gave a fitness business its own branded app and client management system without the cost of native app development.",
    role: "Sole architect and developer",
  },
  {
    id: "urban-route-nemt",
    index: "04",
    name: "Urban Route — NEMT Fleet Management",
    desc: "Non-Emergency Medical Transport fleet suite — Admin, Driver & Passenger apps with real-time ride sync across web, iOS, and Android.",
    tags: ["React Native", "TypeScript", "Supabase", "PostgreSQL"],
    type: "Mobile",
    liveUrl: "https://urbroute.com/",
    problem:
      "NEMT operators relied on phone calls for dispatch, had no live tracking of drivers, no patient self-service booking, and no automated driver-to-patient updates — resulting in missed pickups and a poor patient experience.",
    solution:
      "Three interconnected apps: Admin (dispatch + fleet overview), Driver (trip management + navigation), Passenger (booking + live ride tracking). Rides sync in real time throughout their lifecycle.",
    implementation:
      "Single codebase targeting Web, iOS, and Android. Supabase Realtime provides live location and trip status sync. Adaptive update frequency (frequent when moving, less when idle) for battery optimisation.",
    outcome:
      "Eliminated all phone-based dispatch, patients self-booked and tracked rides in real time, operators had full fleet visibility, and missed pickups dropped.",
    futureScope:
      "AI-driven route optimisation for consolidating close-in pickups. Automated insurance and compliance reporting. Hospital integration for pre-booked medical transport.",
    deployment: "Supabase · Web · iOS · Android",
    cicd: "GitHub Actions with platform-specific build targets",
    businessValue: "Replaced a phone-based dispatch operation with three interconnected apps, eliminating missed pickups and reducing operational overhead.",
    role: "Sole architect and developer",
  },
  {
    id: "traineasy-mobile",
    index: "05",
    name: "TrainEasy Mobile — Fitness App",
    desc: "Membership-based fitness app for Android — expert workout plans, meal tracking, body measurements, and gym membership management.",
    tags: ["Flutter", "Dart", "Supabase", "PostgreSQL"],
    type: "Mobile",
    liveUrl: "https://play.google.com/store/apps/details?id=com.tsf.swj.traineasy",
    problem:
      "Gym members and individual trainers used multiple apps to track exercise, nutrition, and membership — with no single map and no way to track individual progress.",
    solution:
      "A membership-based Flutter app that lets users follow expert-designed workout plans, log food intake, and monitor progress. Gym admins can manage all members and assign individual plans.",
    implementation:
      "Flexible workout system integrating preset workouts with coach-assigned custom plans. Membership-based access control at the database level through RLS policies. Automated Play Store builds via Fastlane.",
    outcome:
      "Live on the Google Play Store. Members tracked workouts and meals in one place for the first time. Coaches reduced admin time by managing memberships and plans directly in the app.",
    futureScope:
      "Cross-platform release, AI-driven workout adjustments based on logged performance, and community challenges.",
    deployment: "Google Play Store",
    cicd: "GitHub Actions with Fastlane",
    businessValue: "Gave a fitness business a production-grade mobile app without the typical 6-month native development timeline.",
    role: "Sole architect and developer",
  },
  {
    id: "petspos",
    index: "06",
    name: "PetsPOS — AI-Enhanced Point of Sale",
    desc: "Multi-platform POS for US pet businesses — desktop, web, and mobile — with AI-powered stock analytics and reorder predictions.",
    tags: ["AI", "SaaS", "Cross-Platform"],
    type: "AI / SaaS",
    liveUrl: "https://petsposai.web.app/home",
    problem:
      "Pet store owners managed operations manually, experienced regular stockouts on popular products, overstocked slow sellers, and had no cross-location visibility for multi-store operations.",
    solution:
      "Unified POS covering sales, inventory, and reporting across desktop, web, and mobile — with AI capabilities that surface stockout risks and reorder suggestions before they affect business.",
    implementation:
      "Single codebase for desktop, web, iOS, and Android. Offline-first transaction queue that synchronises when connectivity is restored — critical for desktop POS reliability. AI analytics layer analyses sales patterns to generate reorder predictions.",
    outcome:
      "Stockouts dropped for pilot stores. Multi-store operators gained cross-location inventory visibility for the first time. Offline-first architecture ensured no lost sales during connectivity problems.",
    futureScope:
      "Supplier integration for one-click reordering. Customer loyalty programme integrated in the POS. Expansion to other specialty retail verticals.",
    deployment: "Supabase · Web · Desktop · Play Store",
    cicd: "GitHub Actions with platform-specific build targets",
    businessValue: "Replaced manual stock management with predictive AI reordering, reducing stockouts and overstocking across multiple store locations.",
    role: "Sole architect and developer",
  },
  {
    id: "voicify",
    index: "07",
    name: "Voicify — On-Device Transcription",
    desc: "Privacy-first real-time speech-to-text app — all processing happens on-device, no audio ever leaves the phone.",
    tags: ["Flutter", "Dart", "Google Speech-to-Text"],
    type: "Mobile",
    liveUrl: "https://play.google.com/store/apps/details?id=tech.abps.voicify&pli=1",
    problem:
      "Existing transcription apps store audio on remote servers — a privacy concern for classrooms, legal settings, and personal use. Users needed a reliable transcription tool that keeps all data local.",
    solution:
      "A single-purpose app that transcribes audio using on-device speech recognition. Nothing is recorded or transmitted — everything is processed and stored on the device.",
    implementation:
      "Minimised UI to one screen, one purpose. Integrated Google's on-device recognition engine with Flutter's speech synthesis library.",
    outcome:
      "Privacy-first by design: no audio leaves the device. Used in classrooms, legal note-taking, and accessibility settings where server-based apps are not acceptable.",
    futureScope:
      "Multi-language support, export to PDF/DOCX, offline speaker diarisation to label who said what in multi-person recordings.",
    deployment: "App Store · Play Store",
    cicd: "GitHub Actions with Fastlane",
    businessValue: "Delivered a trusted, privacy-first utility with strong organic discoverability in its niche.",
    role: "Sole architect and developer",
  },
  {
    id: "sanandin-infotech",
    index: "08",
    name: "Sanandin Infotech — Corporate Website",
    desc: "Performance-oriented corporate website for an IT services company, optimised for SEO and inbound lead generation.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    type: "Web",
    liveUrl: "https://www.sanandinfotech.com/",
    problem:
      "The company had no web presence, making it hard for prospective customers to find or evaluate them online — leaving them to discover competitors instead.",
    solution:
      "A fast, SEO-optimised corporate landing page with structured data, strong Core Web Vitals, and clear services and credibility communication.",
    implementation:
      "Global CDN delivery with Vercel Edge and CSS-only animations for a lean bundle. Static generation with JSON-LD structured data for SEO.",
    outcome:
      "The client began receiving inbound inquiries within weeks of launch, with strong Lighthouse scores across performance, accessibility, and SEO.",
    futureScope:
      "Blog for thought leadership, case study pages for completed projects, live chat integration for immediate contact with prospects.",
    deployment: "Vercel",
    cicd: "GitHub Actions → Vercel deploy",
    businessValue: "Gave an IT services company its first professional web presence, directly generating inbound business leads.",
    role: "Sole architect and developer",
  },
  {
    id: "vision-immigration",
    index: "09",
    name: "Vision Immigration — Lead Generation Site",
    desc: "Clean, fast landing page for a Punjab-based immigration company — with CMS-driven content and automatic redeploy on publish.",
    tags: ["Next.js", "Prismic CMS", "TypeScript", "Tailwind CSS"],
    type: "Web",
    liveUrl: "https://vision-immigration.vercel.app/",
    problem:
      "An immigration company had no online presence and was losing potential clients unable to find them or verify their credibility. The team also needed to update content without involving developers.",
    solution:
      "Professional landing page with Prismic as headless CMS — no developer required for content updates. Webhooks automatically redeploy the site on every publish.",
    implementation:
      "Near-instant static site with Prismic CMS via REST API. Automatic redeployment on content changes via Vercel webhook integration.",
    outcome:
      "Content is managed entirely by the client. Increased inbound enquiry rate since launch. The site continues to appear in local searches for immigration services.",
    futureScope:
      "Multi-language support for Punjabi and Hindi. Online consultation booking integrated with the contact flow. Testimonials section with structured review schema.",
    deployment: "Vercel · Prismic CMS",
    cicd: "GitHub Actions → Vercel deploy on content publish",
    businessValue: "Delivered a professional web presence with full client CMS control, immediately generating local search enquiries.",
    role: "Sole architect and developer",
  },
  {
    id: "rohini-sharma-consulting",
    index: "10",
    name: "Lead-Generation Website for a Lean Six Sigma & ISO 9001 Consultant",
    desc: "Lead-generation website for an industrial and quality consultant — service and sector pages, regional SEO hubs, an interactive audit-readiness calculator, and 11 downloadable PDF/Excel templates.",
    tags: ["Next.js", "Tailwind CSS", "Programmatic SEO", "Lead Generation", "Manufacturing"],
    type: "Web",
    liveUrl: "https://www.rohinisharma.in/",
    problem:
      "A specialist Lean Six Sigma and ISO 9001 consultant needed credibility and inbound enquiries from plant managers and quality heads, who evaluate consultants on proof of expertise before they ever pick up the phone.",
    solution:
      "A corporate-buyer-focused site that demonstrates expertise instead of just claiming it: dedicated service and sector pages, regional hubs for local search, a free audit-readiness calculator, and downloadable templates that give visitors something useful before they get in touch.",
    implementation:
      "Built on Next.js with Tailwind CSS. Service and sector pages plus programmatically generated region hubs for local SEO. An interactive audit-readiness calculator that works as a lead-generation tool. A library of 11 downloadable PDF and Excel templates, and a consultation intake form that qualifies enquiries.",
    outcome:
      "Live in production. The consultant now has a dedicated site covering services, sectors, regions, tools and templates, with a structured intake form for consultation requests. Traffic, ranking and lead figures will be added once there is enough data to report accurately.",
    futureScope:
      "Case studies with measured client results, a knowledge-base section for audit and certification guides, and lead tracking from calculator completion through to consultation booking.",
    deployment: "Next.js (SSG) on a global CDN",
    businessValue: "Gives a specialist consultant a credible online presence aimed at manufacturing and packaging buyers, with free tools and templates that attract and qualify inbound leads.",
    role: "Sole architect and developer",
  },
  {
    id: "marks-group-label-manufacturer",
    index: "11",
    name: "Marks Group — B2B Label Manufacturer Website",
    desc: "Role-based B2B website for a label manufacturer serving pharma, beverage, wines and spirits, cosmetics and FMCG brands, with sector pages, a 13-stage process walkthrough and a quote form.",
    tags: ["Next.js", "B2B Website", "SEO", "Manufacturing", "Packaging"],
    type: "Web",
    liveUrl: "https://landing.marksgroup.app/",
    problem:
      "A label manufacturer with strong production capability had no web presence that spoke to the different people involved in a B2B purchase. Procurement, production, QA, brand and executive buyers each evaluate a supplier on different criteria, and a generic brochure site answers none of them well.",
    solution:
      "A site organised around the buyer. A \"What brings you here?\" role selector routes procurement, production, QA, brand and executive visitors to the content they care about. Concrete capability data replaces vague marketing claims, and a quote form promises a 24-hour response.",
    implementation:
      "Sections for capabilities, a 13-stage process plan, quality, technology, five industry pages, raw materials, automation, gallery, facility, leadership and insights. Headline figures from the production floor: 1.5M+ m² per month, 8 lines (7 flexo and 1 digital), 10 colours and 100% inline inspection. A hero that rotates by sector (spirits, cosmetics, beverage), a \"6C Framework\" for differentiation, and sector pages and FAQs written to rank for searches such as \"label manufacturer Baddi\".",
    outcome:
      "Live as a landing site for the manufacturer. Ties together the ERP and flexographic printing work: the site is written from an understanding of how the plant actually runs and how its buyers evaluate it. Enquiry and ranking figures are not yet published.",
    futureScope:
      "Customer logos and case examples, certificate and test-report evidence for quality claims, a sales-specific quote email address, and aligning canonical and Open Graph URLs with the production domain.",
    deployment: "Next.js on a global CDN",
    businessValue: "Presents manufacturing capability in terms each type of B2B buyer can evaluate, and turns the site into a quote-request channel for pharma, beverage and FMCG brands.",
    role: "Sole architect and developer",
  },
];

// ─────────────────────────────────────────────
// TECH PARTNER SERVICES (homepage cards)
// ─────────────────────────────────────────────
export const techPartnerServices = [
  {
    id: "ai",
    icon: "✦",
    title: "AI & ML Integration",
    desc: "AI assistants grounded in your own data, document processing, predictive analytics, and LLM-backed workflows. The assistant on this site is a live example.",
    href: "/services/ai-development",
    projects: ["bookdrive", "petspos"],
  },
  {
    id: "ai-stabilization",
    icon: "◎",
    title: "AI Product Stabilisation",
    desc: "Half-built AI product or prototype? I make it production-ready: predictable model costs with no billing spikes, reliable answers, and a UX users trust.",
    href: "/services/ai-product-stabilization",
    projects: [],
  },
  {
    id: "web-saas",
    icon: "◈",
    title: "Web & SaaS",
    desc: "Business websites, customer portals, admin dashboards, and multi-tenant SaaS platforms built to scale.",
    href: "/services/saas-development",
    projects: ["bookdrive", "multi-tenant-erp"],
  },
  {
    id: "business-automation",
    icon: "⬡",
    title: "Business Automation",
    desc: "Replace spreadsheets, manual processes, and repetitive workflows with reliable, maintainable software.",
    href: "/services/business-automation",
    projects: ["multi-tenant-erp"],
  },
  {
    id: "erp",
    icon: "◇",
    title: "ERP & Internal Systems",
    desc: "Inventory, production, operations, reporting, and workflow systems for manufacturing and operations teams.",
    href: "/services/erp-development",
    projects: ["multi-tenant-erp"],
  },
  {
    id: "mobile",
    icon: "△",
    title: "Mobile Applications",
    desc: "Modern iOS and Android applications, from Flutter cross-platform builds to React Native — backed by scalable APIs.",
    href: "/services/mobile-app-development",
    projects: ["urban-route-nemt", "traineasy-mobile"],
  },
  {
    id: "existing",
    icon: "↺",
    title: "Existing Software",
    desc: "Modernisation, performance improvements, integrations, maintenance, and new features for systems already in production.",
    href: "/services/software-development",
    projects: [],
  },
];

// ─────────────────────────────────────────────
// SERVICES (detailed — for /services pages)
// ─────────────────────────────────────────────
export const services = [
  {
    id: "ai-development",
    title: "AI & ML Integration",
    shortDesc: "Practical AI and machine learning built into your product or operations, where it has measurable impact.",
    fullDesc:
      "AI is most valuable when it solves a specific, measurable problem: answering customer questions from your own information, reducing manual data entry, predicting stock or demand, or surfacing insights from data you already have. I integrate AI and ML where they genuinely help, with guardrails, not as a feature checkbox. The AI assistant on this website is a working example: it answers only from this site's content, matches a visitor's problem to relevant work, and drafts a project brief they can send.",
    capabilities: [
      "AI assistants grounded in your own business data",
      "OpenAI and Google Gemini API integration",
      "Intelligent document processing and data extraction",
      "Predictive analytics (e.g. stock and reorder predictions)",
      "LLM-backed workflows and automation",
      "On-device AI for privacy-sensitive applications",
      "Guardrails: grounded answers, structured output, rate limiting",
    ],
    stack: ["OpenAI API", "Google Gemini", "Python", "Next.js", "LangChain", "Supabase"],
    relatedProjects: ["bookdrive", "petspos", "voicify"],
    relatedIndustries: ["saas", "manufacturing"],
    href: "/services/ai-development",
  },
  {
    id: "ai-product-stabilization",
    title: "AI Product Stabilisation",
    shortDesc: "Take a half-built AI product to production: cost-optimised, reliable, and a UX users trust.",
    fullDesc:
      "Many AI products stall between demo and production. The prototype works, then real users arrive and the problems start: model bills spike, answers are inconsistent, requests time out, and the interface confuses people. I take over partially developed AI products, find what is breaking, and make them stable, cost-optimised and pleasant to use — without throwing away the work you already have.",
    capabilities: [
      "Codebase and architecture review of the existing AI product",
      "Cost control: token budgets, caching, right-sized models, rate limits and usage caps",
      "Billing-spike protection with usage monitoring and alerts",
      "Reliable outputs: grounding, structured responses, validation and fallbacks",
      "Timeouts, retries and graceful error handling",
      "UX polish: clear states, honest AI messaging, faster perceived responses",
    ],
    stack: ["Google Gemini", "OpenAI API", "Next.js", "Python", "Supabase", "Vercel"],
    relatedProjects: ["bookdrive", "petspos"],
    relatedIndustries: ["saas"],
    href: "/services/ai-product-stabilization",
  },
  {
    id: "web-development",
    title: "Web Development",
    shortDesc: "Fast, accessible, production-ready websites and web applications.",
    fullDesc:
      "From marketing sites and landing pages to complex web applications and customer portals — built with Next.js, TypeScript, and a focus on performance, SEO, and long-term maintainability.",
    capabilities: [
      "Business websites and marketing sites",
      "Customer and client portals",
      "Admin dashboards and internal tools",
      "CMS-driven sites with Prismic, Contentful, or Sanity",
      "Core Web Vitals and SEO optimisation",
      "Progressive Web Apps (PWA)",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "Supabase", "Prismic"],
    relatedProjects: ["sanandin-infotech", "vision-immigration"],
    relatedIndustries: ["saas", "manufacturing", "logistics"],
    href: "/services/web-development",
  },
  {
    id: "software-development",
    title: "Software Development",
    shortDesc: "Custom software designed around your exact operational requirements.",
    fullDesc:
      "Not every business problem fits an off-the-shelf product. I build custom software that maps directly to how your business actually works — from internal tools and workflow systems to APIs and data pipelines.",
    capabilities: [
      "Custom web applications",
      "Internal tools and workflow systems",
      "REST APIs and backend services",
      "Database design and optimisation",
      "System integrations and data pipelines",
      "Legacy system modernisation",
    ],
    stack: ["Next.js", "Node.js", "Python", "PostgreSQL", "Supabase", "Docker"],
    relatedProjects: ["multi-tenant-erp", "traineasy", "gateflow"],
    relatedIndustries: ["manufacturing", "logistics"],
    href: "/services/software-development",
  },
  {
    id: "saas-development",
    title: "SaaS Development",
    shortDesc: "Multi-tenant SaaS platforms with billing, access control, and production-grade architecture.",
    fullDesc:
      "Building a SaaS product requires decisions that are hard to reverse — data architecture, multi-tenancy, billing, access control. I design these foundations correctly from the start, so you're not rebuilding them later.",
    capabilities: [
      "Multi-tenant architecture with full data isolation",
      "Authentication and role-based access control",
      "Subscription billing integration",
      "Admin and customer dashboards",
      "AI-powered features and workflows",
      "Scalable cloud deployment",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Stripe", "Vercel"],
    relatedProjects: ["bookdrive", "multi-tenant-erp", "traineasy", "gateflow"],
    relatedIndustries: ["saas", "fitness"],
    href: "/services/saas-development",
  },
  {
    id: "mobile-app-development",
    title: "Mobile App Development",
    shortDesc: "Cross-platform iOS and Android apps that feel native, backed by real APIs.",
    fullDesc:
      "I build mobile apps with Flutter (iOS + Android from a single codebase) and React Native — connected to production-grade backends, optimised for performance, and deployable to the App Store and Play Store.",
    capabilities: [
      "Cross-platform iOS and Android (Flutter)",
      "React Native applications",
      "Offline-first apps with local data sync",
      "Real-time features with live data",
      "Play Store and App Store deployment",
      "Fastlane automated build pipelines",
    ],
    stack: ["Flutter", "Dart", "React Native", "TypeScript", "Supabase", "Firebase"],
    relatedProjects: ["urban-route-nemt", "traineasy-mobile", "petspos", "voicify"],
    relatedIndustries: ["logistics", "fitness"],
    href: "/services/mobile-app-development",
  },
  {
    id: "erp-development",
    title: "ERP & Internal Systems",
    shortDesc: "Custom ERP and operations software that maps to how your business actually works.",
    fullDesc:
      "Generic ERP systems are often too rigid, too expensive, or built for a different industry. I design and build custom ERP and internal systems that precisely match your operational processes — from manufacturing and inventory to scheduling and reporting.",
    capabilities: [
      "Multi-tenant ERP architecture",
      "Inventory and stock management",
      "Production scheduling and machine load balancing",
      "Order management and dispatch workflows",
      "Role-based access and approvals",
      "Reporting, dashboards, and data export",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Node.js", "GitHub Actions"],
    relatedProjects: ["multi-tenant-erp"],
    relatedIndustries: ["manufacturing", "logistics"],
    href: "/services/erp-development",
  },
  {
    id: "business-automation",
    title: "Business Automation",
    shortDesc: "Turn manual, repetitive work into automated, reliable software processes.",
    fullDesc:
      "If your team is running operations on spreadsheets, WhatsApp groups, or manual data entry — I can design and build software that handles it automatically. The goal is not just to digitise existing processes, but to design them better.",
    capabilities: [
      "Workflow automation and approval systems",
      "Scheduled jobs, cron tasks, and background workers",
      "Data sync between systems and APIs",
      "Automated reporting and notifications",
      "Document generation and processing",
      "CI/CD and deployment automation",
    ],
    stack: ["Python", "Node.js", "GitHub Actions", "Supabase", "Next.js", "Webhooks"],
    relatedProjects: ["multi-tenant-erp", "traineasy", "gateflow"],
    relatedIndustries: ["manufacturing", "logistics"],
    href: "/services/business-automation",
  },
];

// ─────────────────────────────────────────────
// INDUSTRIES
// ─────────────────────────────────────────────
export const industries = [
  {
    id: "manufacturing",
    title: "Manufacturing",
    shortDesc: "ERP, production scheduling, inventory management, and operational software for manufacturers.",
    icon: "⬡",
    relatedProjects: ["multi-tenant-erp", "gateflow"],
    relatedServices: ["erp-development", "business-automation", "software-development"],
    href: "/industries/manufacturing",
  },
  {
    id: "logistics",
    title: "Logistics & Transport",
    shortDesc: "Fleet management, real-time tracking, dispatch systems, and route optimisation.",
    icon: "△",
    relatedProjects: ["urban-route-nemt", "gateflow"],
    relatedServices: ["mobile-app-development", "software-development"],
    href: "/industries/logistics",
  },
  {
    id: "fitness",
    title: "Fitness & Wellness",
    shortDesc: "Gym management, coaching platforms, member tracking, and fitness mobile apps.",
    icon: "◈",
    relatedProjects: ["traineasy", "traineasy-mobile"],
    relatedServices: ["saas-development", "mobile-app-development"],
    href: "/industries/fitness",
  },
  {
    id: "saas",
    title: "SaaS & Software Products",
    shortDesc: "Multi-tenant SaaS architecture, AI features, billing, and product engineering.",
    icon: "◇",
    relatedProjects: ["bookdrive", "petspos"],
    relatedServices: ["saas-development", "ai-development", "web-development"],
    href: "/industries/saas",
  },
];

// ─────────────────────────────────────────────
// LOCATIONS
// ─────────────────────────────────────────────
export const locations = [
  {
    id: "hoshiarpur",
    name: "Hoshiarpur",
    region: "Punjab, India",
    desc: "Based in Hoshiarpur — working with local businesses and remote clients worldwide.",
    href: "/locations/hoshiarpur",
  },
  {
    id: "punjab",
    name: "Punjab",
    region: "India",
    desc: "Serving businesses across Punjab — Hoshiarpur, Ludhiana, Jalandhar, Chandigarh, Amritsar.",
    href: "/locations/punjab",
  },
  {
    id: "india",
    name: "India",
    region: "Nationwide",
    desc: "Available for remote projects across India — startup, enterprise, or growing business.",
    href: "/locations/india",
  },
];

// ─────────────────────────────────────────────
// PROCESS STEPS
// ─────────────────────────────────────────────
export const processSteps = [
  {
    num: "01",
    title: "Understand the problem",
    desc: "Before writing any code, I learn your business: the operational context, the real problem, and what success looks like. Most software failures start with misunderstood requirements.",
  },
  {
    num: "02",
    title: "Design the architecture",
    desc: "I map the data model, system boundaries, user flows, and technical decisions before building. Architecture decisions made early are cheap — the same decisions made after building are expensive.",
  },
  {
    num: "03",
    title: "Build incrementally",
    desc: "I break every feature into deployable increments. You see progress early and can redirect before we've built too far in the wrong direction. No big-bang launches.",
  },
  {
    num: "04",
    title: "Ship to production",
    desc: "Every project I deliver ships with a real deployment strategy — CI/CD pipelines, monitoring, error tracking, and uptime checks — not just a working dev environment.",
  },
  {
    num: "05",
    title: "Maintain and evolve",
    desc: "Software doesn't end at launch. I remain available for maintenance, performance improvements, new features, and integrations — as a long-term technology partner, not a one-off vendor.",
  },
];

// ─────────────────────────────────────────────
// INFRASTRUCTURE ITEMS
// ─────────────────────────────────────────────
export const infraItems = [
  {
    label: "Deployment",
    value: "Vercel · VPS (Nginx) · Supabase",
    detail: "Zero-downtime deploy, edge functions, managed Postgres, custom architecture for any project size.",
  },
  {
    label: "CI/CD",
    value: "GitHub Actions",
    detail: "Automated lint → type-check → build → deploy pipeline on every push.",
  },
  {
    label: "Automation",
    value: "Webhooks · Cron jobs · Realtime subscriptions",
    detail: "Auto-scheduling, background sync, Supabase Realtime for live data.",
  },
  {
    label: "Observability",
    value: "Error Tracking · Logs · Uptime · Alerts",
    detail: "Full observability stack: error tracking with source maps, structured logging, uptime checking, and real-time alerts — every production system is instrumented from day one.",
  },
  {
    label: "Security",
    value: "Row Level Security · Bot protection · RBAC",
    detail: "Postgres RLS for tenant isolation, permission-based access control, bot protection on public endpoints.",
  },
];

// ─────────────────────────────────────────────
// AI ITEMS
// ─────────────────────────────────────────────
export const aiItems = [
  {
    name: "OpenAI API",
    desc: "Content generation, quiz creation, and adaptive learning system integrations in production.",
  },
  {
    name: "Prompt Engineering",
    desc: "Accurate prompt templates with versioning, confidence scores, and accuracy checks for AI-generated content.",
  },
  {
    name: "AI Analytics",
    desc: "Stock trend analysis, reorder predictions, and sales pattern recognition in production POS systems.",
  },
  {
    name: "On-Device AI",
    desc: "Real-time transcription in mobile apps that requires no server and is privacy-oriented.",
  },
];

// ─────────────────────────────────────────────
// SKILLS
// ─────────────────────────────────────────────
export const skills = [
  {
    category: "AI / ML",
    items: ["Google Gemini", "OpenAI API", "LLM Integration", "Prompt Engineering", "Structured Outputs", "AI Cost Control", "On-Device AI", "AI Analytics"],
  },
  {
    category: "AI Integration",
    items: ["LLM API Integration", "Grounded Assistants", "AI Workflow Automation", "Structured JSON Outputs", "AI in Web & Mobile Apps", "Prompt Versioning", "Token & Cost Budgeting"],
  },
  {
    category: "Python & Automation",
    items: ["Python", "Automation Scripts", "API Integrations", "Data Processing", "Scheduled Pipelines"],
  },
  {
    category: "Project Management",
    items: ["Agile Delivery", "Scoping & Estimation", "Sprint Planning", "Roadmapping", "Client Communication", "Risk & Scope Control", "Linear", "Notion"],
  },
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
    category: "AI Dev Tools",
    items: ["Cursor IDE", "GitHub Copilot", "Kiro", "Claude", "ChatGPT", "AI Code Review"],
  },
  {
    category: "Tools & Workflow",
    items: ["Git", "Figma", "Fastlane", "Postman", "Linear", "Notion"],
  },
];

// ─────────────────────────────────────────────
// STACK SECTIONS (for /stack page)
// ─────────────────────────────────────────────
export const stackSections = [
  {
    id: "ai-engineering",
    label: "AI-Accelerated Engineering",
    heading: "Ship faster with AI",
    desc: "A team of developers used to take days to write code I now write in hours — using AI to accelerate the entire development cycle, not just for code completion.",
    items: [
      {
        icon: "⌘",
        title: "AI-Assisted Development",
        desc: "Generates, refactors, and reviews code in real time — saving 60–70% of boilerplate and catching bugs before they ship.",
      },
      {
        icon: "◈",
        title: "Architecture Planning",
        desc: "AI as a thought partner for system design, trade-off analysis, and documentation — faster decisions, better outcomes.",
      },
      {
        icon: "△",
        title: "Automated Code Review",
        desc: "AI-powered pull request review catches patterns, security issues, and performance regressions before they hit production.",
      },
      {
        icon: "◇",
        title: "Testing Acceleration",
        desc: "AI generates unit tests, edge cases, and integration tests — improving coverage without extending timelines.",
      },
    ],
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    heading: "How I Ship",
    desc: "Systems thinking from local dev to production. Every project ships with a real deployment strategy.",
    items: [],
  },
  {
    id: "monitoring",
    label: "Always-On Observability",
    heading: "Production visibility",
    desc: "Every production system I ship is instrumented from day one — errors, performance, uptime, and user behaviour.",
    items: [
      {
        icon: "⬡",
        title: "Error Tracking",
        desc: "Sentry with source maps — errors captured in production with full stack traces and context.",
      },
      {
        icon: "◈",
        title: "Uptime Monitoring",
        desc: "Automated uptime checks with instant alerts — know about downtime before your users do.",
      },
      {
        icon: "△",
        title: "Performance Budgets",
        desc: "Lighthouse CI on every PR — Core Web Vitals stay green because regressions are caught before deploy.",
      },
      {
        icon: "◇",
        title: "Structured Logging",
        desc: "Structured logs in production — searchable, filterable, and correlated across services.",
      },
      {
        icon: "✦",
        title: "Real User Monitoring",
        desc: "Real-world performance data from actual users — not just synthetic benchmarks.",
      },
      {
        icon: "↺",
        title: "Alert Routing",
        desc: "Alerts routed to the right channel — critical issues page immediately, warnings queue for review.",
      },
    ],
  },
  {
    id: "cms",
    label: "Headless Content Architecture",
    heading: "Content without constraints",
    desc: "The right CMS for each project — from developer-friendly APIs to client-manageable content with zero code changes.",
    items: [
      {
        icon: "◈",
        title: "Prismic",
        desc: "Slice-based content modelling — ideal for marketing sites where clients need full content control without touching code.",
      },
      {
        icon: "⬡",
        title: "Contentful",
        desc: "Enterprise-grade structured content with strong API — used for complex content models and multi-locale projects.",
      },
      {
        icon: "△",
        title: "WordPress (Headless)",
        desc: "WordPress as a CMS backend with a Next.js frontend — clients keep familiar editing, users get fast modern UX.",
      },
      {
        icon: "◇",
        title: "Sanity",
        desc: "Fully customisable schema with real-time collaboration — used for projects where the content model is complex and evolving.",
      },
    ],
  },
  {
    id: "server-actions",
    label: "Efficient Server Actions",
    heading: "Less client JavaScript",
    desc: "Server Actions reduce client-side JavaScript, simplify form handling, and eliminate unnecessary API routes.",
    items: [
      {
        icon: "◈",
        title: "Form Handling",
        desc: "Forms that submit directly to server functions — no API route boilerplate, no client-side state complexity.",
      },
      {
        icon: "⬡",
        title: "Optimistic Updates",
        desc: "Instant UI feedback with server validation — the best of both worlds without managing complex state.",
      },
      {
        icon: "△",
        title: "Progressive Enhancement",
        desc: "Forms that work without JavaScript and feel instant with it — accessible by default.",
      },
      {
        icon: "◇",
        title: "Reduced Bundle Size",
        desc: "Moving logic to the server reduces what ships to the browser — faster initial loads, better CWV.",
      },
    ],
  },
];
