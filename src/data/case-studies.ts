export interface CaseStudy {
  id: string;
  category: string;
  siloTag: string;
  clientProfile: string;
  headline: string;
  problem: {
    summary: string;
    metricsBefore: string[];
  };
  architectureSolution: {
    summary: string;
    stack: string[];
    implementationSteps: string[];
  };
  measurableImpact: {
    summary: string;
    metricsAfter: {
      value: string;
      label: string;
    }[];
  };
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "b2b-saas-telemetry-platform",
    category: "SaaS Engineering",
    siloTag: "Web & Software Engineering",
    clientProfile: "Multi-State Fleet & Cold-Chain B2B Operator (Series A)",
    headline:
      "Re-Architecting a Fragmented Legacy Operations Spreadsheet into a Multi-Tenant SaaS Platform",
    problem: {
      summary:
        "A rapidly growing cold-chain logistics operator ran 420+ enterprise shipments weekly across 19 brittle Excel workbooks and manual WhatsApp PDF drops. Page timeouts on their legacy PHP portal stalled enterprise buyer demos and delayed invoicing by up to 18 days.",
      metricsBefore: [
        "18-day average Proof-of-Delivery invoicing lag",
        "4.8s legacy portal load time causing demo churn",
        "28 hrs/week spent manually reconciling carrier payouts",
      ],
    },
    architectureSolution: {
      summary:
        "Our IIT engineering pod designed a clean multi-tenant SaaS application backed by Next.js App Router, Python FastAPI microservices, and PostgreSQL with row-level tenant isolation, paired with CA-audited automated invoice state machines.",
      stack: [
        "Next.js App Router",
        "TypeScript",
        "Python / FastAPI",
        "PostgreSQL",
        "Automated PDF Engine",
      ],
      implementationSteps: [
        "Modeled multi-tenant PostgreSQL schemas with strict RBAC and immutable audit logs.",
        "Built real-time shipment telemetry views achieving sub-1s Largest Contentful Paint.",
        "Automated GST-compliant invoice generation triggered immediately upon digital POD verification.",
      ],
    },
    measurableImpact: {
      summary:
        "Within 60 days of production rollout, back-office reconciliation hours collapsed and the platform became a primary enterprise sales differentiator.",
      metricsAfter: [
        { value: "0.9s", label: "Portal Largest Contentful Paint" },
        { value: "74%", label: "Reduction in Manual Billing Ops" },
        { value: "11 Days", label: "Faster Cash Collection Cycle" },
      ],
    },
  },
  {
    id: "project-hermes-n8n-pipeline",
    category: "n8n / Project Hermes Automation",
    siloTag: "Workflow Automation",
    clientProfile: "High-Ticket B2B Advisory & FinTech Education Brand",
    headline:
      "Deploying Project Hermes & Project Jarvis to Route 1,400+ Monthly Social Leads Automatically",
    problem: {
      summary:
        "Generating 180K+ monthly organic views across YouTube, Instagram, and LinkedIn created an unmanageable flood of DMs and comments. High-intent executives waited 24–48 hours for manual replies while the leadership team spent every Monday building pipeline spreadsheets by hand.",
      metricsBefore: [
        "32-hour median lead response delay on Instagram & LinkedIn",
        "~41% of inbound social prospects lost before CRM entry",
        "14 hrs/week manual executive reporting bottleneck",
      ],
    },
    architectureSolution: {
      summary:
        "We deployed self-hosted n8n orchestrations powered by Project Hermes (cross-platform intent capture) and Project Jarvis (autonomous executive reporting), eliminating recurring per-task SaaS fees.",
      stack: [
        "Self-Hosted n8n",
        "Project Hermes AI",
        "Project Jarvis AI",
        "YouTube / IG / LinkedIn APIs",
        "HubSpot CRM",
      ],
      implementationSteps: [
        "Connected YouTube, Instagram, and LinkedIn webhook/polling listeners into an LLM intent classifier.",
        "Enriched qualified company domains, routed leads into HubSpot stages, and dispatched sub-60s booking links.",
        "Configured Project Jarvis to compile daily CAC, lead source attribution, and conversion digests in Slack.",
      ],
    },
    measurableImpact: {
      summary:
        "Response speed moved from days to seconds, capturing enterprise mandates that previously leaked to competitors.",
      metricsAfter: [
        { value: "42 sec", label: "Median Speed-to-Lead" },
        { value: "3.2x", label: "Booked Strategy Calls from Social" },
        { value: "100%", label: "Manual Monday Spreadsheets Eliminated" },
      ],
    },
  },
  {
    id: "local-seo-outbound-growth-engine",
    category: "Local SEO + Lead Gen",
    siloTag: "Search & Acquisition",
    clientProfile: "Multi-City Specialty Dental & Healthcare Group (6 Clinics)",
    headline:
      "Capturing Top-3 Local Map Packs & Building a Predictable B2B Corporate Wellness Pipeline",
    problem: {
      summary:
        "Despite strong clinical outcomes, 6 regional clinics paid escalating Meta/Google CPCs while failing to rank in Top-3 Google Map results for high-margin implant and aligner treatments. Corporate HR partnerships were non-existent.",
      metricsBefore: [
        "Page-2 organic rankings for core treatment keywords",
        "Heavy reliance on paid ads with rising ₹/USD acquisition costs",
        "Zero systematic B2B HR / corporate partnership outreach",
      ],
    },
    architectureSolution: {
      summary:
        "We rebuilt the clinic web architecture with SSR programmatic treatment/city pages and LocalBusiness JSON-LD, launched automated post-visit Google review loops, and deployed a targeted B2B outbound system for corporate HR wellness contracts.",
      stack: [
        "Technical SEO + JSON-LD",
        "Google Map Optimization",
        "Programmatic Landing Pages",
        "Outbound B2B Engine",
        "n8n Review Automation",
      ],
      implementationSteps: [
        "Resolved Core Web Vitals bottlenecks and deployed structured schema across all 6 Google Business Profiles.",
        "Automated post-appointment review routing via n8n, lifting verified review velocity across every clinic.",
        "Launched verified B2B outbound sequences targeting regional HR directors for annual corporate dental retainers.",
      ],
    },
    measurableImpact: {
      summary:
        "Organic search and Google Maps became the #1 patient source within 90 days, supplemented by recurring corporate HR accounts.",
      metricsAfter: [
        { value: "Top 3", label: "Map Pack Rankings Across 6 Locations" },
        { value: "215+", label: "Monthly Organic Consultations" },
        { value: "47%", label: "Drop in Blended Patient Acquisition Cost" },
      ],
    },
  },
];
