MASTER BUILD PROMPT: AUTOMATEA (B2B Automation, Engineering & Growth Partner Platform)

Instructions for Antigravity IDE Agent:
Act as a Principal Full-Stack Architect, Technical SEO Specialist, and Elite UI/UX Engineer. Your task is to scaffold, architect, and build the complete production-ready web application for AUTOMATEA using Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.
Follow every specification in this document strictly. Do not skip pages, do not use placeholder "Lorem Ipsum" text, and do not compromise Core Web Vitals.

1. THE PROJECT BRAIN (Core Identity, Strategy & Rules)

1.1 Brand Positioning

Company Name: AUTOMATEA

Tagline: Engineered by IIT Alumni. Strategized by CAs & CSs.

Identity: A high-ticket B2B Automation, Custom Software Engineering, and Growth Partner agency. We do not compete with low-cost freelancers; we act as an outsourced Fractional CTO & Growth Team.

Cumulative Track Record Framing: AUTOMATEA is a collective formed by senior IIT engineers, Chartered Accountants (CAs), and Company Secretaries (CSs). All metrics displayed represent the team's verified, cumulative track record merged into one agency.

1.2 Visual Design System (Strict Palette)

Primary Dark / Background: Deep Graphite (#1C1E21) — used for primary surfaces, hero overlays, dark bento cards, and navigation.

Primary Light / Contrast Surface: Soft Cloud White (#F8F9FA) — used for alternating high-readability sections, typography on dark backgrounds, and clean contrast.

Primary Accent / CTA: Sunshine Yellow (#FFD60A) — used exclusively for high-intent CTAs, glowing borders, active toggle states, ROI highlights, and key metrics.

Secondary Surface / Borders: Slate Graphite (#2A2D32) and Muted Border (#34383F).

Typography: Clean, geometric sans-serif (Inter or Plus Jakarta Sans via next/font/google) for body/UI, paired with a sharp display font (Space Grotesk or Syne) for headlines.

1.3 Strict Performance & SEO Guardrails (NON-NEGOTIABLE)

No Heavy 3D Blocking LCP: Do NOT use heavy Three.js or Spline canvases that block initial render. Use lightweight CSS/Tailwind micro-interactions, Aceternity/Magic UI-style glowing borders, bento grids, and subtle GPU-accelerated Framer Motion animations.

No Scroll-Hijacking: Never override native browser scrolling. Use smooth viewport-triggered reveals (whileInView, viewport={{ once: true }}).

Hero Video Optimization: Place an HTML5 <video> (muted, looping, playsInline, preload="metadata", with a static poster fallback) exclusively in the Home Page Hero section behind the headline, covered by a translucent Deep Graphite (#1C1E21/80) overlay for 100% text contrast.

Server-Side Rendering (SSR/SSG): All service silos, pricing, and programmatic SEO pages must render semantic HTML (<h1>, <h2>, <p>, <article>) on the server so search engine crawlers index every keyword immediately.

Global Currency State: Implement a React Context (CurrencyContext) with a persistent USD ($) / INR (₹) Toggle in the Navbar. Switching currency must dynamically update all prices across the Pricing page, Service Silos, Growth Partner page, and the Interactive ROI Calculator.

2. TECH STACK & FOLDER ARCHITECTURE

Framework: Next.js 15+ (App Router, TypeScript)

Styling: Tailwind CSS v4 + clsx + tailwind-merge

Animations: framer-motion

Icons: lucide-react

SEO: Next.js Metadata API, dynamic sitemap.ts, robots.ts, JSON-LD Structured Data (Organization & Service schemas).

src/
├── app/
│   ├── layout.tsx                      # Root layout, fonts, CurrencyProvider, Navbar, Footer
│   ├── page.tsx                        # Home Page (Hero Video, 2 Paths, Track Record, ROI Calc, Audit)
│   ├── about/page.tsx                  # Team (IITians, CAs, CSs) + LinkedIn verification links
│   ├── growth-partner/page.tsx         # High-ticket Monthly Retainer ("The AUTOMATEA Ecosystem")
│   ├── pricing/page.tsx                # Hybrid Pricing (A La Carte, Retainer, Paid Blueprint Audit)
│   ├── work/page.tsx                   # Case Studies (Problem -> Solution -> Impact)
│   ├── contact/page.tsx                # Strategy Call (Calendly embed + 3-Question Qualifier)
│   ├── solutions/
│   │   ├── web-software/page.tsx       # Silo 1: Websites, Custom Apps, SaaS
│   │   ├── workflow-automation/page.tsx# Silo 2: n8n, Scripting, Project Hermes & Project Jarvis
│   │   ├── search-visibility/page.tsx  # Silo 3: SEO, Local Maps, AdSense
│   │   └── acquisition-scale/page.tsx  # Silo 4: Lead Gen, Social Growth, Business Growth
│   ├── industries/
│   │   └── [slug]/page.tsx             # Programmatic SEO (pSEO) Dynamic Template
│   ├── privacy-policy/page.tsx         # Compliance & Legal
│   ├── terms-of-service/page.tsx       # Compliance & Legal
│   ├── api/
│   │   ├── audit/route.ts              # Backend Brain: 60-Sec SEO Audit -> n8n Webhook
│   │   └── lead/route.ts               # Backend Brain: Strategy Call Qualifier -> CRM/n8n Webhook
│   ├── sitemap.ts                      # Auto-generated XML sitemap including all pSEO routes
│   └── robots.ts                       # Search crawler directives
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx                  # Clean nav + Solutions dropdown + USD/INR toggle + CTA
│   │   └── Footer.tsx                  # Legal links + Plain-text SEO links to all 11+ services & pSEO
│   ├── home/
│   │   ├── HeroVideo.tsx               # Optimized background video + Graphite overlay + Headline
│   │   ├── TrackRecordGrid.tsx         # 4-column enterprise metrics banner
│   │   ├── TwoPathsSection.tsx         # Targeted Solutions vs. Growth Partner split
│   │   ├── RoiCalculator.tsx           # V1 Feature 1: Interactive Automation ROI Calculator
│   │   └── LiveAuditMagnet.tsx         # V1 Feature 2: 60-Second Free SEO & Speed Audit Form
│   └── ui/
│       ├── BentoGrid.tsx               # Aceternity-style bento grid with Sunshine Yellow hover glow
│       ├── CurrencyToggle.tsx          # USD / INR pill switcher
│       └── SectionHeading.tsx          # Consistent typography component
├── context/
│   └── CurrencyContext.tsx             # Global USD/INR state & formatting helper
└── data/
    ├── services.ts                     # All 4 Silos & 11+ services structured data
    ├── pricing.ts                      # Dual-currency pricing tiers (USD & INR)
    ├── team.ts                         # Leadership (IIT Alumni, CAs, CSs)
    └── industries.ts                   # 10+ pSEO industry niches data


3. THE BACKEND BRAIN (API Routes & n8n Webhooks)

Create .env.example with:

N8N_AUDIT_WEBHOOK_URL=https://your-n8n-instance.com/webhook/seo-audit
N8N_LEAD_WEBHOOK_URL=https://your-n8n-instance.com/webhook/strategy-call
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/automatea/strategy-call


3.1 POST /api/audit (60-Second Free SEO & Speed Audit)

Input: { websiteUrl: string, email: string } (validate URL and email format).

Logic:

If process.env.N8N_AUDIT_WEBHOOK_URL is configured, POST the JSON payload { websiteUrl, email, timestamp, source: "AUTOMATEA_WEB" } to the n8n webhook.

If not configured (local dev), simulate a 1.2s processing delay and return a clean 200 OK JSON response: { success: true, message: "Audit triggered! Your 60-second SEO & Speed Report is being generated and sent to your inbox." }.

3.2 POST /api/lead (Strategy Call Qualifier)

Input: { name: string, email: string, company: string, bottleneck: string, model: "Targeted Solution" | "Growth Partner" | "Paid Tech Audit", budget: string, currency: "USD" | "INR" }.

Logic: Forward payload to process.env.N8N_LEAD_WEBHOOK_URL (with graceful local fallback) and return 200 OK so the frontend transitions smoothly to the Calendly booking embed.

4. COMPLETE PAGE-BY-PAGE FRONTEND SPECIFICATION

4.1 Global Navigation (Navbar.tsx)

Left: AUTOMATEA bold wordmark (with subtle Sunshine Yellow accent dot or circuit icon).

Center: Solutions (Dropdown linking to the 4 Silos) | Growth Partner | Work | Pricing | About.

Right: USD / INR Toggle + Primary Sunshine Yellow CTA Button: Book Strategy Call (/contact).

4.2 Home Page (src/app/page.tsx)

Hero Section (HeroVideo.tsx):

Background: Muted looping HTML5 <video> (/videos/automatea-hero.mp4 with fallback gradient if video file is missing) + bg-[#1C1E21]/80 overlay.

Trust Pill: "Engineered by IIT Alumni. Strategized by CAs & CSs."

<h1>: Scale Your Business with Intelligent Automation & Growth Engineering.

Sub-headline: We build high-performance software, deploy autonomous n8n workflows, and engineer predictable B2B acquisition.

CTAs: Book Strategy Call (Sunshine Yellow) & Explore Solutions (Ghost White).

Track Record Grid (TrackRecordGrid.tsx):

Subtitle: Our Team's Verified Cumulative Track Record

4 High-Impact Cards:

200+ — Digital Platforms & Web Architectures Deployed

150+ — Enterprise Workflows & API Integrations Built

10+ — Custom SaaS & Application Ecosystems Engineered

8 — Brands Scaled via End-to-End Digital Transformation

The Two Paths (TwoPathsSection.tsx):

Path A — Targeted Solutions (A La Carte): Solve a specific bottleneck (Web/SaaS, n8n Automation, SEO/Maps, or Lead Gen).

Path B — Growth Partner Retainer: Hire an entire elite tech & growth department as your Fractional CTO & Growth Team.

Interactive Automation ROI Calculator (RoiCalculator.tsx):

3 Interactive Sliders:

Employees doing manual tasks (1 to 50)

Hours wasted per employee / week (2 to 40)

Average hourly cost (Dynamic range based on USD/INR toggle: $10–$100/hr or ₹300–₹4,000/hr)

Live Output Card (Deep Graphite with Sunshine Yellow border):

Displays Annual Capital Lost to Manual Work (employees * hours * cost * 52).

Displays Estimated Annual Savings with AUTOMATEA (70% Efficiency Gain).

Direct CTA: Claim This Savings — Book Strategy Call.

60-Second Live SEO & Speed Audit (LiveAuditMagnet.tsx):

Headline: Don't Take Our Word For It — Test Our Automation Live.

Form: Website URL + Work Email -> Triggers /api/audit -> Displays interactive confirmation state.

4.3 The 4 Service Silo Pages (src/app/solutions/*)

Each silo page must feature a pain-point Hero, a Bento Grid detailing the specific services, a Pricing Anchor (synced with USD/INR), and a Strategy Call CTA.

Web & Software Engineering (/solutions/web-software):

Services: Corporate Websites, Custom Web Apps, Full-Stack SaaS Products.

Tech Stack Badges: Next.js, React, TypeScript, Python/FastAPI, PostgreSQL.

Starting Anchor: $3,000 / ₹2,50,000.

Workflow Automation (/solutions/workflow-automation):

Services: n8n Workflow Automation, Custom Python Scripting, CRM & Social API Syncs (YouTube, Instagram, LinkedIn).

Dedicated Section — "Our Proprietary AI Infrastructure":

Project Hermes: Autonomous Cross-Platform Lead Routing Agent (connects YouTube, Instagram, and LinkedIn directly into client CRMs).

Project Jarvis: Internal Operations & Data Intelligence Agent (replaces manual reporting and administrative bottlenecks).

Starting Anchor: $1,500 / workflow / ₹1,25,000 / workflow.

Search & Visibility (/solutions/search-visibility):

Services: Technical SEO Optimization, Google Map Optimization (Local SEO), AdSense & Monetization Architecture.

Starting Anchor: $500 / month / ₹40,000 / month.

Acquisition & Scale (/solutions/acquisition-scale):

Services: Outbound Lead Generation Systems (200+ Qualified B2B Strategy Sessions Booked), Corporate Social Handler Growth (10+ Brand Architectures Managed at Scale), End-to-End Business Growth.

Starting Anchor: $1,200 / month / ₹1,00,000 / month.

4.4 Growth Partner Page (/growth-partner)

Positioned as "The AUTOMATEA Ecosystem" — an exclusive monthly retainer replacing an entire in-house tech & marketing department.

Visual Flow Diagram (built with clean animated CSS/Framer Motion cards): SEO & Maps -> High-Speed Web App -> Project Hermes / n8n Automation -> CRM & Lead Gen -> Revenue Scale.

Price: Starting at $4,000 / month (or ₹3,30,000 / month).

CTA: Apply for Partnership (links to /contact?model=growth-partner).

4.5 Hybrid Pricing Page (/pricing)

Includes the USD / INR Toggle prominently at the top.

Tier 1: Paid Tech & Automation Blueprint (Low-Friction Entry)

Price: $350 / ₹29,000 (One-time, 48-hour delivery).

Value: Complete technical & financial bottleneck audit by our IIT engineers and CA/CS consultants + step-by-step roadmap.

Guarantee Badge: 100% Deductible from your first project or retainer month.

Tier 2: Targeted Solutions (A La Carte)

Displays "Starting At" anchors for all 4 Silos.

Tier 3: Growth Partner Retainer (Highlighted in Sunshine Yellow)

Price: Starting at $4,000/mo / ₹3,30,000/mo.

FAQ Accordion: Explains why we use "Starting At" pricing (custom scope, ROI-based value, zero surprise billing).

4.6 About Us Page (/about)

Explains the AUTOMATEA Collective story (how senior IIT alumni, CAs, and CSs merged their 200+ project track record into one agency).

Leadership & Engineering Grid: Cards for Tech Leadership (IIT Alumni) and Business/Compliance Consulting Heads (Chartered Accountants & Company Secretaries), each with a Verify on LinkedIn link button.

4.7 Work / Case Studies Page (/work)

Structured strictly as Problem -> Architecture/Solution -> Measurable Impact (no generic image galleries). Include 3 detailed B2B case studies covering SaaS Engineering, n8n/Hermes Automation, and Local SEO + Lead Gen.

4.8 Contact / Strategy Call Page (/contact)

Two-Column Conversion Layout (No generic "Message" box):

Left Column: Value reminder (what they get on the 30-minute Strategy Call) + Direct contact details + Trust badges.

Right Column: Interactive 3-Question Qualifying Form:

What is your current biggest operational bottleneck?

Which engagement model fits best? (Targeted Solution / Growth Partner Retainer / 48-Hour Paid Tech Audit)

What is your allocated budget range? (Synced with USD/INR toggle)

Submitting triggers /api/lead and reveals the embedded Calendly booking widget.

4.9 Programmatic SEO (pSEO) Engine (/industries/[slug])

Create src/data/industries.ts containing 10 high-intent B2B niches:

real-estate (Real Estate & Property Tech)

dental-clinics (Dental & Medical Clinics)

logistics (Logistics & Supply Chain)

saas-startups (B2B SaaS Startups)

ca-firms (Chartered Accountancy & Legal Firms)

ecommerce (D2C & E-Commerce Brands)

coaching-institutes (EdTech & Coaching Centers)

hospitality (Hotels & Luxury Hospitality)

manufacturing (Manufacturing & Distribution)

financial-advisors (Wealth Management & FinTech)

Implement generateStaticParams() and dynamic generateMetadata() in src/app/industries/[slug]/page.tsx so every niche renders a tailored, SEO-optimized landing page featuring industry-specific n8n workflows, pain points, and CTAs.

4.10 Footer & Legal (/privacy-policy, /terms-of-service)

Footer: Clean multi-column layout in Deep Graphite. Includes a dedicated "All Services & Industries" plain-text SEO link directory listing all 11+ discrete services and the 10 pSEO industry pages so crawlers index the entire site cleanly without cluttering the top Navbar.

5. EXECUTION CHECKLIST FOR ANTIGRAVITY IDE

Execute the build in this exact order:

Initialize Next.js (App Router, TypeScript, Tailwind CSS) and install framer-motion and lucide-react.

Configure tailwind.config / globals.css with the Deep Graphite (#1C1E21), Soft Cloud White (#F8F9FA), and Sunshine Yellow (#FFD60A) theme tokens.

Build src/context/CurrencyContext.tsx and all structured data files in src/data/.

Build the Backend Brain API routes (/api/audit, /api/lead) and .env.example.

Build global layout components (Navbar.tsx, Footer.tsx) and reusable UI primitives (BentoGrid.tsx, CurrencyToggle.tsx).

Build the Home Page with HeroVideo.tsx, TrackRecordGrid.tsx, TwoPathsSection.tsx, RoiCalculator.tsx, and LiveAuditMagnet.tsx.

Build all 4 Service Silo pages, Growth Partner, Pricing, Work, About, Contact, Legal pages, and the dynamic /industries/[slug] pSEO engine.

Add sitemap.ts, robots.ts, and verify zero TypeScript or ESLint errors with npm run build.