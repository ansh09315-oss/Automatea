import type { DualPrice } from "@/context/CurrencyContext";

export interface DiscreteService {
  id: string;
  name: string;
  siloSlug: SiloSlug;
  href: string;
  tagline: string;
  description: string;
  deliverables: string[];
  metricHighlight?: string;
}

export type SiloSlug =
  | "web-software"
  | "workflow-automation"
  | "search-visibility"
  | "acquisition-scale";

export interface ServiceSilo {
  slug: SiloSlug;
  href: `/solutions/${SiloSlug}`;
  title: string;
  shortTitle: string;
  heroHeadline: string;
  painPoint: string;
  summary: string;
  startingPrice: DualPrice;
  deliveryCadence: string;
  techStack: string[];
  services: DiscreteService[];
  seoTitle: string;
  seoDescription: string;
}

export interface ProprietaryAgent {
  codename: string;
  title: string;
  role: string;
  description: string;
  channels: string[];
  outcomes: string[];
}

export const PROPRIETARY_AI_AGENTS: ProprietaryAgent[] = [
  {
    codename: "Project Hermes",
    title: "Autonomous Cross-Platform Lead Routing Agent",
    role: "Inbound & Social Intent Capture -> CRM Pipeline",
    description:
      "Continuously monitors YouTube comments, Instagram DMs, and LinkedIn engagements, enriches prospect company metadata, scores intent using LLM classification, and routes qualified decision-makers directly into HubSpot, Salesforce, or Pipedrive with instant Slack alerts.",
    channels: ["YouTube Data API", "Instagram Graph API", "LinkedIn Events", "HubSpot / CRM"],
    outcomes: [
      "Zero leads lost in unmonitored social inboxes",
      "Sub-90-second speed-to-lead routing",
      "Automated follow-up context synced to your CRM",
    ],
  },
  {
    codename: "Project Jarvis",
    title: "Internal Operations & Data Intelligence Agent",
    role: "Automated Ops Reporting -> Executive Clarity",
    description:
      "Eliminates manual spreadsheet reconciliation and recurring administrative bottlenecks. Pulls live operational data across billing, support, warehouse, and project trackers to produce CA-grade unit economics digests, anomaly alerts, and automated compliance checklists.",
    channels: ["PostgreSQL / ERP", "Stripe / Razorpay", "Google Workspace", "Slack / Email"],
    outcomes: [
      "Replaces 15-25 hrs/week of manual ops reporting",
      "Real-time margin and SLA breach detection",
      "Audit-ready structured operational logs",
    ],
  },
];

export const SERVICE_SILOS: ServiceSilo[] = [
  {
    slug: "web-software",
    href: "/solutions/web-software",
    title: "Web & Software Engineering",
    shortTitle: "Web & SaaS",
    heroHeadline:
      "Sub-Second Web Platforms & Full-Stack SaaS Built by IIT Engineers.",
    painPoint:
      "Slow, template-bloated websites and brittle no-code MVPs bleed enterprise trust and stall out the moment real traffic or multi-tenant data scales.",
    summary:
      "Production-grade corporate sites, custom web applications, and multi-tenant SaaS products engineered for Core Web Vitals, strict security, and long-term IP ownership.",
    startingPrice: { usd: 600, inr: 50000 },
    deliveryCadence: "3–8 weeks sprint delivery",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Python/FastAPI",
      "PostgreSQL",
    ],
    seoTitle:
      "Web & Software Engineering | Custom SaaS & Next.js Apps — AUTOMATEA",
    seoDescription:
      "High-performance corporate websites, custom internal web apps, and full-stack SaaS products built with Next.js, TypeScript, Python/FastAPI, and PostgreSQL.",
    services: [
      {
        id: "corporate-websites",
        name: "Corporate Websites",
        siloSlug: "web-software",
        href: "/solutions/web-software#corporate-websites",
        tagline: "95+ Core Web Vitals & B2B Authority Architecture",
        description:
          "Server-rendered Next.js marketing platforms crafted to convert enterprise buyers with instant page loads, interactive ROI magnets, and technical SEO baked into the markup.",
        deliverables: [
          "SSR/SSG Next.js App Router codebase",
          "Dynamic JSON-LD schema & XML sitemaps",
          "CMS or structured MDX publishing pipeline",
          "CRM webhook capture & analytics events",
        ],
        metricHighlight: "< 1.2s LCP on mobile & desktop",
      },
      {
        id: "custom-web-apps",
        name: "Custom Web Apps",
        siloSlug: "web-software",
        href: "/solutions/web-software#custom-web-apps",
        tagline: "Internal Portals, Client Dashboards & Workflow Tools",
        description:
          "Replace fragmented spreadsheets and manual approval chains with role-based operational dashboards, real-time inventory/audit tools, and secure customer portals.",
        deliverables: [
          "Role-based access control (RBAC) & SSO",
          "REST / GraphQL APIs with FastAPI or Node",
          "Automated PDF/CSV audit exports",
          "PostgreSQL schema with migration safety",
        ],
        metricHighlight: "70% faster internal task completion",
      },
      {
        id: "full-stack-saas",
        name: "Full-Stack SaaS Products",
        siloSlug: "web-software",
        href: "/solutions/web-software#full-stack-saas",
        tagline: "Zero-to-One Multi-Tenant Commercial Software",
        description:
          "End-to-end SaaS product architecture from database isolation and Stripe/Razorpay subscription billing to usage metering, background queues, and production observability.",
        deliverables: [
          "Multi-tenant PostgreSQL & tenant isolation",
          "Subscription billing, webhooks & invoicing",
          "Async worker queues & API rate limiting",
          "CI/CD pipeline & SOC-aligned logging",
        ],
        metricHighlight: "10+ custom SaaS ecosystems shipped",
      },
    ],
  },
  {
    slug: "workflow-automation",
    href: "/solutions/workflow-automation",
    title: "Workflow Automation",
    shortTitle: "Automation & AI",
    heroHeadline:
      "Eliminate Manual Copy-Paste Ops with Autonomous n8n & Python Agents.",
    painPoint:
      "High-salaried operators spend 30% of their week moving CSVs, chasing social DMs, reconciling invoices, and assembling status spreadsheets by hand.",
    summary:
      "Self-hosted n8n orchestrations, custom Python data pipelines, and our proprietary Project Hermes & Project Jarvis AI agents engineered for deterministic reliability.",
    startingPrice: { usd: 425, inr: 35000 },
    deliveryCadence: "7–14 days per production workflow",
    techStack: [
      "n8n Self-Hosted",
      "Python 3.12",
      "FastAPI Webhooks",
      "YouTube / IG / LinkedIn APIs",
      "HubSpot / Salesforce",
    ],
    seoTitle:
      "Workflow Automation | n8n, Python & AI Agents (Hermes & Jarvis) — AUTOMATEA",
    seoDescription:
      "Enterprise n8n workflow automation, custom Python scripting, CRM & social API syncs, and proprietary AI agents Project Hermes and Project Jarvis.",
    services: [
      {
        id: "n8n-workflow-automation",
        name: "n8n Workflow Automation",
        siloSlug: "workflow-automation",
        href: "/solutions/workflow-automation#n8n-workflow-automation",
        tagline: "Fault-Tolerant Multi-System Orchestration",
        description:
          "Production n8n pipelines with dead-letter retries, idempotency keys, webhook signature verification, and full ownership on your private cloud—zero per-seat SaaS tax.",
        deliverables: [
          "Self-hosted or VPC-isolated n8n deployment",
          "Error-recovery queues & Slack/Pager alerts",
          "Idempotent webhook ingestion & retries",
          "Runbook documentation for your ops team",
        ],
        metricHighlight: "150+ enterprise workflows deployed",
      },
      {
        id: "custom-python-scripting",
        name: "Custom Python Scripting",
        siloSlug: "workflow-automation",
        href: "/solutions/workflow-automation#custom-python-scripting",
        tagline: "Heavy ETL, Scraping, Document & ERP Bridges",
        description:
          "When visual workflow nodes hit limits, our engineers write clean, asynchronous Python services for PDF/invoice parsing, legacy ERP syncs, and financial reconciliations.",
        deliverables: [
          "Async Python workers & containerized jobs",
          "Automated GST/tax & invoice extraction",
          "Structured validation with Pydantic schemas",
          "Scheduled cron & event-driven triggers",
        ],
        metricHighlight: "99.8% deterministic pipeline accuracy",
      },
      {
        id: "crm-social-api-syncs",
        name: "CRM & Social API Syncs",
        siloSlug: "workflow-automation",
        href: "/solutions/workflow-automation#crm-social-api-syncs",
        tagline: "YouTube, Instagram & LinkedIn Connected to Revenue",
        description:
          "Bidirectional synchronization across YouTube, Instagram, LinkedIn, WhatsApp Business, and your CRM so every inbound comment, DM, or form fill becomes an attributed deal.",
        deliverables: [
          "YouTube, Instagram & LinkedIn event listeners",
          "Lead enrichment & ICP scoring pipelines",
          "Bi-directional CRM stage & attribution sync",
          "Automated calendar & Slack deal notifications",
        ],
        metricHighlight: "Powered by Project Hermes & Jarvis",
      },
    ],
  },
  {
    slug: "search-visibility",
    href: "/solutions/search-visibility",
    title: "Search & Visibility",
    shortTitle: "SEO & Maps",
    heroHeadline:
      "Own High-Intent Organic Search & Local Map Packs Without Ad Burn.",
    painPoint:
      "Competitors capture high-intent buyers every day in organic search and Google Maps simply because your technical architecture and local signals are invisible.",
    summary:
      "Code-level technical SEO, programmatic landing pages, Google Business Profile dominance, and structured publisher monetization systems built for compounding traffic.",
    startingPrice: { usd: 250, inr: 20000, suffix: "/ month" },
    deliveryCadence: "Compounding monthly execution",
    techStack: [
      "Core Web Vitals",
      "JSON-LD Schema",
      "Programmatic SEO",
      "Google Business Profile",
      "Search Console Analytics",
    ],
    seoTitle:
      "Search & Visibility | Technical SEO, Google Maps & Monetization — AUTOMATEA",
    seoDescription:
      "Technical SEO optimization, Google Map Local SEO dominance, and AdSense & publisher monetization architectures by AUTOMATEA.",
    services: [
      {
        id: "technical-seo-optimization",
        name: "Technical SEO Optimization",
        siloSlug: "search-visibility",
        href: "/solutions/search-visibility#technical-seo-optimization",
        tagline: "Crawlability, Schema Graphs & Programmatic Landing Pages",
        description:
          "We fix crawl budget waste, hydration traps, duplicate canonicals, and Core Web Vitals bottlenecks—while shipping SSR programmatic SEO pages that rank for buyer intent.",
        deliverables: [
          "Full technical crawl & Core Web Vitals remediation",
          "Automated XML sitemaps & Organization/Service JSON-LD",
          "Programmatic SEO template & internal link graph",
          "Monthly keyword gap & search intent reporting",
        ],
        metricHighlight: "3.4x average organic impression lift",
      },
      {
        id: "google-map-optimization",
        name: "Google Map Optimization (Local SEO)",
        siloSlug: "search-visibility",
        href: "/solutions/search-visibility#google-map-optimization",
        tagline: "Capture Top-3 Local Map Pack Calls & Directions",
        description:
          "Turn regional searches into high-intent inbound phone calls and clinic/office bookings through structured GBP optimization, geo-grid tracking, and review automation.",
        deliverables: [
          "Google Business Profile category & attribute audit",
          "LocalBusiness JSON-LD & NAP citation consistency",
          "Automated post-visit review request workflows",
          "City & service-area hyper-local landing pages",
        ],
        metricHighlight: "Top-3 Local Pack visibility across target zones",
      },
      {
        id: "adsense-monetization",
        name: "AdSense & Monetization Architecture",
        siloSlug: "search-visibility",
        href: "/solutions/search-visibility#adsense-monetization",
        tagline: "High-RPM Content Portals & Policy-Compliant Layouts",
        description:
          "Design high-yield digital media properties with clean CLS-safe ad slot geometry, policy compliance verification, and search traffic funnels engineered for maximum RPM.",
        deliverables: [
          "AdSense / programmatic header-bidding layout prep",
          "Zero-CLS reserved ad slots protecting SEO rankings",
          "High-intent editorial hub & internal recirculating UX",
          "Policy & Core Web Vitals compliance monitoring",
        ],
        metricHighlight: "Zero CLS penalties on monetized slots",
      },
    ],
  },
  {
    slug: "acquisition-scale",
    href: "/solutions/acquisition-scale",
    title: "Acquisition & Scale",
    shortTitle: "Acquisition",
    heroHeadline:
      "Predictable B2B Pipeline Engineering — Not Random Cold Outreach.",
    painPoint:
      "Relying solely on referrals creates volatile revenue spikes, while generic lead-gen agencies burn your domain reputation with uncalibrated spam.",
    summary:
      "Automated outbound B2B strategy booking engines, executive social authority systems, and CA-aligned end-to-end revenue scaling.",
    startingPrice: { usd: 500, inr: 40000, suffix: "/ month" },
    deliveryCadence: "Launch in 14 days, continuous optimization",
    techStack: [
      "DNS / DMARC / DKIM",
      "Apollo & Clay Enrichment",
      "LinkedIn Authority",
      "n8n Reply Routing",
      "Unit Economics Tracking",
    ],
    seoTitle:
      "Acquisition & Scale | B2B Outbound Lead Gen & Growth Systems — AUTOMATEA",
    seoDescription:
      "Outbound B2B lead generation systems (200+ qualified strategy sessions booked), corporate social handler growth, and end-to-end business growth engineering.",
    services: [
      {
        id: "outbound-lead-generation",
        name: "Outbound Lead Generation Systems",
        siloSlug: "acquisition-scale",
        href: "/solutions/acquisition-scale#outbound-lead-generation",
        tagline: "200+ Qualified B2B Strategy Sessions Booked",
        description:
          "Multi-domain outbound infrastructure with pristine deliverability, intent-enriched prospect lists, and automated reply routing straight to your sales calendar.",
        deliverables: [
          "Warm sending infrastructure & DMARC/SPF/DKIM setup",
          "Verified decision-maker enrichment & ICP scoring",
          "Personalized trigger-based outreach sequences",
          "Automated calendar booking & CRM pipeline sync",
        ],
        metricHighlight: "200+ Qualified B2B Strategy Sessions Booked",
      },
      {
        id: "corporate-social-growth",
        name: "Corporate Social Handler Growth",
        siloSlug: "acquisition-scale",
        href: "/solutions/acquisition-scale#corporate-social-growth",
        tagline: "10+ Brand Architectures Managed at Scale",
        description:
          "Position founders and corporate channels as category authorities across LinkedIn, YouTube, and Instagram—backed by Project Hermes intent capture.",
        deliverables: [
          "Executive LinkedIn & B2B brand positioning systems",
          "Structured content distribution & repurposing ops",
          "Inbound engagement capture via Project Hermes",
          "Pipeline attribution across organic social channels",
        ],
        metricHighlight: "10+ Brand Architectures Managed at Scale",
      },
      {
        id: "end-to-end-business-growth",
        name: "End-to-End Business Growth",
        siloSlug: "acquisition-scale",
        href: "/solutions/acquisition-scale#end-to-end-business-growth",
        tagline: "CA-Guided Unit Economics + Full-Funnel Engineering",
        description:
          "Align acquisition spend, pricing tiers, conversion rate optimization, and retention automation under a unified growth roadmap audited by Chartered Accountants.",
        deliverables: [
          "CAC, LTV & payback period financial modeling",
          "Landing page & qualification funnel optimization",
          "Lifecycle onboarding & retention automations",
          "Weekly executive growth & revenue scorecards",
        ],
        metricHighlight: "8 brands scaled via full digital transformation",
      },
    ],
  },
];

export const ALL_DISCRETE_SERVICES: DiscreteService[] = SERVICE_SILOS.flatMap(
  (silo) => silo.services
);

export function getSiloBySlug(slug: SiloSlug): ServiceSilo {
  const silo = SERVICE_SILOS.find((item) => item.slug === slug);
  if (!silo) {
    throw new Error(`Unknown service solution: ${slug}`);
  }
  return silo;
}
