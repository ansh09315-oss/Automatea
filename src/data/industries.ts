export interface IndustryNiche {
  slug: string;
  name: string;
  shortName: string;
  seoTitle: string;
  seoDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  painPoints: {
    title: string;
    detail: string;
  }[];
  n8nWorkflows: {
    name: string;
    trigger: string;
    action: string;
    impact: string;
  }[];
  recommendedSilos: {
    title: string;
    href: string;
    reason: string;
  }[];
  benchmarkRoi: string;
  complianceNote: string;
}

export const INDUSTRIES: IndustryNiche[] = [
  {
    slug: "real-estate",
    name: "Real Estate & Property Tech",
    shortName: "Real Estate",
    seoTitle:
      "Real Estate Automation, PropTech Apps & Local SEO | AUTOMATEA",
    seoDescription:
      "Automate property lead routing with Project Hermes, rank on Google Maps across high-value micro-markets, and ship custom buyer portals for Real Estate firms.",
    heroHeadline:
      "Stop Losing High-Ticket Property Buyers to Slow WhatsApp & Portal Follow-Ups.",
    heroSubheadline:
      "Engineered for developers, brokerages, and PropTech teams: instant portal/social lead qualification, local map pack dominance, and automated site-visit scheduling.",
    painPoints: [
      {
        title: "Fragmented Portal & Social Leads",
        detail:
          "Inquiries from Instagram reels, YouTube walkthroughs, and property portals sit untouched for hours while prospects book tours with faster competitors.",
      },
      {
        title: "Manual Broker Commission & Document Tracking",
        detail:
          "Sales ops teams waste 20+ hours weekly reconciling booking tokens, KYC documents, and channel partner payouts in disconnected spreadsheets.",
      },
      {
        title: "Zero Local Search Ownership",
        detail:
          "High-intent searches like 'luxury 3BHK near me' route to aggregator directories charging 30%+ referral margins instead of your direct brand.",
      },
    ],
    n8nWorkflows: [
      {
        name: "Project Hermes Property Lead Router",
        trigger: "YouTube walkthrough comment, IG DM, or Meta Lead Ad",
        action:
          "Enriches budget/location intent, assigns round-robin broker in HubSpot, and dispatches instant WhatsApp brochure + Calendly tour link.",
        impact: "< 45 sec lead response time",
      },
      {
        name: "Automated Site-Visit No-Show Recovery",
        trigger: "CRM tour scheduled or missed",
        action:
          "Sends timed SMS/WhatsApp reminders, location pins, and auto-reschedule slots synced with broker availability.",
        impact: "+34% tour show-up rate",
      },
      {
        name: "Project Jarvis Inventory & Escrow Digest",
        trigger: "Daily 8:00 AM schedule or unit reservation event",
        action:
          "Reconciles available inventory, booking receipts, and RERA/compliance milestones into an executive dashboard.",
        impact: "18 hrs/week ops time reclaimed",
      },
    ],
    recommendedSilos: [
      {
        title: "Workflow Automation (Project Hermes)",
        href: "/solutions/workflow-automation",
        reason: "Unify social, portal, and WhatsApp buyer inquiries inside one CRM.",
      },
      {
        title: "Search & Visibility (Google Maps)",
        href: "/solutions/search-visibility",
        reason: "Own regional project searches without paying aggregator tax.",
      },
    ],
    benchmarkRoi: "3.1x faster lead-to-site-visit conversion within 45 days",
    complianceNote:
      "Includes CA/CS-structured channel partner payout reconciliation and buyer consent audit logs.",
  },
  {
    slug: "dental-clinics",
    name: "Dental & Medical Clinics",
    shortName: "Dental & Medical",
    seoTitle:
      "Dental & Medical Clinic Automation & Local Map SEO | AUTOMATEA",
    seoDescription:
      "Dominate Top-3 Google Maps for high-value procedures, eliminate front-desk phone bottlenecks, and automate patient recall workflows for clinics.",
    heroHeadline:
      "Fill High-Value Chair Time with Local Map Dominance & Automated Patient Recall.",
    heroSubheadline:
      "Built for multi-chair dental studios, orthodontists, and specialty clinics: Top-3 Google Maps visibility, zero missed inquiries, and automated hygiene/implant follow-ups.",
    painPoints: [
      {
        title: "Missed Calls During Peak Chair Hours",
        detail:
          "Front-desk coordinators juggling walk-in check-ins miss 30%+ of high-value implant and aligner inquiries calling from Google Maps.",
      },
      {
        title: "Empty Follow-Up Slots & Cancellations",
        detail:
          "Last-minute appointment gaps go unfilled because manual phone reminders happen inconsistently.",
      },
      {
        title: "Buried Google Maps Rankings",
        detail:
          "Strong clinical reputation fails to convert online when GBP categories, treatment pages, and review velocity lag behind corporate chains.",
      },
    ],
    n8nWorkflows: [
      {
        name: "Missed-Call & IG Inquiry Instant Concierge",
        trigger: "Missed clinic call webhook or Instagram consultation DM",
        action:
          "Sends immediate branded booking link, captures treatment interest, and logs patient callback task for coordinator.",
        impact: "0 dropped high-ticket consultations",
      },
      {
        name: "Post-Visit Google Review Engine",
        trigger: "Appointment marked completed in Practice Management System",
        action:
          "Dispatches compliant 2-step feedback check and routes 5-star experiences straight to Google Business Profile.",
        impact: "4x monthly verified Google reviews",
      },
      {
        name: "6-Month Recall & Treatment Reactivation",
        trigger: "Patient reaches 180 days since last hygiene or pending treatment plan",
        action:
          "Triggers personalized reminder sequence with direct slot booking synced to chair calendar.",
        impact: "+22% recurring patient retention",
      },
    ],
    recommendedSilos: [
      {
        title: "Search & Visibility (Local SEO)",
        href: "/solutions/search-visibility",
        reason: "Rank #1-#3 in Google Map Packs for implants, aligners, and emergency care.",
      },
      {
        title: "Workflow Automation",
        href: "/solutions/workflow-automation",
        reason: "Eliminate front-desk booking friction and automate recall sequences.",
      },
    ],
    benchmarkRoi: "15–30 additional high-intent patient bookings per clinic / month",
    complianceNote:
      "Privacy-first webhook architecture minimizing PHI exposure in third-party marketing tools.",
  },
  {
    slug: "logistics",
    name: "Logistics & Supply Chain",
    shortName: "Logistics",
    seoTitle:
      "Logistics Automation, ERP Syncs & Custom Fleet Portals | AUTOMATEA",
    seoDescription:
      "Automate shipment status alerts, invoice-to-POD reconciliation, and custom client tracking portals for logistics and 3PL operators.",
    heroHeadline:
      "Automate POD Reconciliation, Dispatch Alerts & Client Tracking Portals.",
    heroSubheadline:
      "Engineered for freight forwarders, 3PL warehouses, and cold-chain fleets drowning in manual Excel manifests and status phone calls.",
    painPoints: [
      {
        title: "Endless 'Where Is My Shipment?' Tickets",
        detail:
          "Account managers waste hours daily copying tracking IDs from carrier portals into emails for B2B clients.",
      },
      {
        title: "Delayed Invoicing Due to Missing PODs",
        detail:
          "Cash flow stalls for weeks when Proof of Delivery (POD) scans, waybills, and detention charges are reconciled manually.",
      },
      {
        title: "Disconnected TMS, WMS & Accounting Systems",
        detail:
          "Legacy transport software lacks modern APIs, forcing staff to re-key shipment manifests across three tools.",
      },
    ],
    n8nWorkflows: [
      {
        name: "Autonomous POD & Invoice Extraction (Python + n8n)",
        trigger: "Driver uploads POD photo or PDF via WhatsApp/App",
        action:
          "OCR + structured parser matches AWB/waybill number, validates signatures, and pushes invoice-ready records to ERP/Tally/QuickBooks.",
        impact: "DSO reduced by 11 days",
      },
      {
        name: "Proactive Milestone & Exception Notifier",
        trigger: "GPS geofence or carrier webhook status change",
        action:
          "Notifies consignee via branded email/WhatsApp and flags delayed lanes in Slack before client escalations happen.",
        impact: "-65% inbound status tickets",
      },
      {
        name: "Automated RFQ Quote Calculator",
        trigger: "Enterprise shipper submits lane RFQ form",
        action:
          "Computes lane rate card + fuel surcharge rules and outputs branded PDF quote in under 60 seconds.",
        impact: "4x faster freight quote turnaround",
      },
    ],
    recommendedSilos: [
      {
        title: "Workflow Automation (Python & n8n)",
        href: "/solutions/workflow-automation",
        reason: "Bridge legacy TMS/WMS databases to modern accounting and client alerts.",
      },
      {
        title: "Web & Software Engineering",
        href: "/solutions/web-software",
        reason: "Ship a branded real-time B2B shipper portal with Next.js & PostgreSQL.",
      },
    ],
    benchmarkRoi: "70% reduction in back-office manifest & billing hours",
    complianceNote:
      "Includes CA-audited freight margin reporting and e-way bill / GST compliance hooks.",
  },
  {
    slug: "saas-startups",
    name: "B2B SaaS Startups",
    shortName: "B2B SaaS",
    seoTitle:
      "B2B SaaS Engineering, Programmatic SEO & Outbound Growth | AUTOMATEA",
    seoDescription:
      "Ship multi-tenant Next.js/FastAPI products faster, automate PLG-to-CRM lead scoring, and build predictable enterprise demo pipelines.",
    heroHeadline:
      "Ship Production SaaS Architecture & Book 20+ Qualified Enterprise Demos Monthly.",
    heroSubheadline:
      "Act as your Fractional CTO & Growth Team: clean multi-tenant codebases, usage-triggered CRM routing, and programmatic SEO acquisition.",
    painPoints: [
      {
        title: "Technical Debt Blocking Enterprise Deals",
        detail:
          "Early prototypes fail security reviews, lack RBAC/SSO, or choke under slow database queries when mid-market logos test the product.",
      },
      {
        title: "Silent Trial Signups With Zero Sales Follow-Up",
        detail:
          "Product-qualified leads (PQLs) hit activation milestones inside your app without sales ever receiving context in HubSpot.",
      },
      {
        title: "Rising Paid CAC on Generic Keywords",
        detail:
          "Relying exclusively on expensive Google Ads instead of compounding Technical SEO and targeted outbound workflows.",
      },
    ],
    n8nWorkflows: [
      {
        name: "PQL Product-Usage to CRM Router",
        trigger: "Tenant completes key onboarding milestone or hits 80% quota",
        action:
          "Enriches domain via Clearbit/Apollo, calculates ICP score, creates Expansion/Sales task in CRM, and alerts founder Slack.",
        impact: "+42% trial-to-paid conversion",
      },
      {
        name: "Project Hermes Content-to-Demo Attribution",
        trigger: "LinkedIn post engagement or YouTube product tutorial comment",
        action:
          "Identifies founder/VP titles, logs intent in CRM, and initiates personalized outbound follow-up.",
        impact: "Consistent enterprise demo flow",
      },
      {
        name: "Automated Churn Risk Early Warning",
        trigger: "Weekly active seat drop > 35% or failed Stripe webhook",
        action:
          "Alerts Customer Success with usage telemetry and triggers automated dunning + executive check-in sequence.",
        impact: "-28% involuntary & silent churn",
      },
    ],
    recommendedSilos: [
      {
        title: "Web & Software Engineering",
        href: "/solutions/web-software",
        reason: "Next.js, FastAPI, and PostgreSQL multi-tenant architecture built to pass enterprise due diligence.",
      },
      {
        title: "Acquisition & Scale",
        href: "/solutions/acquisition-scale",
        reason: "Systematic outbound demo booking + founder LinkedIn authority.",
      },
    ],
    benchmarkRoi: "Launch production v1 in 4–6 weeks without full-time CTO payroll overhead",
    complianceNote:
      "Full GitHub IP transfer, audit logging, and CA-aligned SaaS ARR / cohort tracking.",
  },
  {
    slug: "ca-firms",
    name: "Chartered Accountancy & Legal Firms",
    shortName: "CA & Legal Firms",
    seoTitle:
      "Workflow Automation & Client Portals for CA & Legal Firms | AUTOMATEA",
    seoDescription:
      "Built by CAs & CSs for CA and legal practices: automate client document chasing, compliance deadline reminders, and custom intake portals.",
    heroHeadline:
      "Eliminate Client Document Chasing & Manual Compliance Reminders Forever.",
    heroSubheadline:
      "Designed from first-hand ICAI & ICSI partner insight: automated KYC/document intake portals, deadline trackers, and high-trust advisory positioning.",
    painPoints: [
      {
        title: "Articles & Associates Wasting Hours Chasing PDFs",
        detail:
          "Qualified professionals spend tax and filing seasons sending repetitive WhatsApp/email nudges for bank statements and GST data.",
      },
      {
        title: "Missed Cross-Sell & Advisory Visibility",
        detail:
          "Clients view the practice purely as compliance filers because onboarding and reporting live in chaotic email threads.",
      },
      {
        title: "Zero High-Intent Digital Authority",
        detail:
          "Corporate retainers go to visible boutique firms while seasoned practices rely solely on word-of-mouth referrals.",
      },
    ],
    n8nWorkflows: [
      {
        name: "Autonomous Client Document Chaser",
        trigger: "Monthly GST / TDS / MCA compliance cycle date",
        action:
          "Sends personalized upload portal link, tracks missing files, escalates 48 hrs before statutory deadline, and organizes files by client/FY.",
        impact: "25+ associate hrs/week saved",
      },
      {
        name: "Automated Engagement Letter & KYC Onboarding",
        trigger: "New retainer proposal approved",
        action:
          "Generates CS-reviewed engagement letter, triggers e-signature, collects PAN/incorporation KYC, and provisions project workspace.",
        impact: "10-minute client onboarding",
      },
      {
        name: "Project Jarvis Statutory Deadline Radar",
        trigger: "Daily compliance calendar check across active entities",
        action:
          "Summarizes upcoming ROC/tax filings, pending client inputs, and partner sign-offs in morning Slack/email brief.",
        impact: "Zero missed statutory deadlines",
      },
    ],
    recommendedSilos: [
      {
        title: "Workflow Automation (Project Jarvis)",
        href: "/solutions/workflow-automation",
        reason: "Automate statutory calendars, document intake, and billing reminders.",
      },
      {
        title: "Web & Software Engineering",
        href: "/solutions/web-software",
        reason: "Launch an authoritative corporate portal and encrypted client document vault.",
      },
    ],
    benchmarkRoi: "Handle 2x client retainer volume with existing associate headcount",
    complianceNote:
      "ICAI/ICSI-respectful advisory positioning with strict client confidentiality boundaries.",
  },
  {
    slug: "ecommerce",
    name: "D2C & E-Commerce Brands",
    shortName: "D2C & E-Commerce",
    seoTitle:
      "D2C E-Commerce Automation, Headless Speed & Retention | AUTOMATEA",
    seoDescription:
      "Boost conversion with sub-second storefronts, automate influencer/VIP tracking with Project Hermes, and sync inventory + COD/RTO ops cleanly.",
    heroHeadline:
      "Protect Margins from Ad-Spend Bleed with Sub-Second Speed & Ops Automation.",
    heroSubheadline:
      "Built for scaling D2C brands: Core Web Vitals storefront optimization, RTO/COD verification workflows, and automated creator seeding pipelines.",
    painPoints: [
      {
        title: "Bloated Storefronts Killing Paid ROAS",
        detail:
          "Every extra second of mobile load time drops checkout conversion while Meta/Google CPCs continue climbing.",
      },
      {
        title: "High COD Return-to-Origin (RTO) Losses",
        detail:
          "Unverified cash-on-delivery orders and delayed inventory syncs across marketplaces quietly erode contribution margin.",
      },
      {
        title: "Manual Influencer & Social DM Management",
        detail:
          "Brand teams miss UGC opportunities and wholesale inquiries buried in daily Instagram comments and DMs.",
      },
    ],
    n8nWorkflows: [
      {
        name: "COD Risk Scoring & WhatsApp Verification",
        trigger: "New Cash-on-Delivery checkout order",
        action:
          "Scores address/pincode risk, dispatches instant 1-tap WhatsApp confirmation, and holds suspicious orders prior to warehouse dispatch.",
        impact: "-31% RTO shipping losses",
      },
      {
        name: "Project Hermes Creator & Wholesale Router",
        trigger: "Instagram/YouTube collab DM or high-follower comment",
        action:
          "Extracts handle metrics, logs creator in Notion/CRM seeding board, and routes B2B retail inquiries straight to sales.",
        impact: "3x creator pipeline velocity",
      },
      {
        name: "Project Jarvis Daily Contribution Margin Sheet",
        trigger: "Midnight daily close",
        action:
          "Pulls Shopify/WooCommerce revenue, Meta/Google ad spend, shipping fees, and COGS into one net-profit report.",
        impact: "Real-time daily EBITDA clarity",
      },
    ],
    recommendedSilos: [
      {
        title: "Web & Software Engineering",
        href: "/solutions/web-software",
        reason: "Sub-second headless landing pages and custom subscription portals.",
      },
      {
        title: "Workflow Automation",
        href: "/solutions/workflow-automation",
        reason: "Automate COD confirmation, ERP syncs, and creator operations.",
      },
    ],
    benchmarkRoi: "+18%–28% net margin improvement via RTO reduction & organic SEO growth",
    complianceNote:
      "Includes CA-structured SKU margin & marketplace settlement reconciliation.",
  },
  {
    slug: "coaching-institutes",
    name: "EdTech & Coaching Centers",
    shortName: "EdTech & Coaching",
    seoTitle:
      "EdTech Automation, Student Portals & YouTube Lead Routing | AUTOMATEA",
    seoDescription:
      "Turn YouTube and Instagram viewers into enrolled cohorts with Project Hermes, custom LMS portals, and automated fee installment ops.",
    heroHeadline:
      "Convert YouTube & Social Attention into Automated Cohort Enrollments.",
    heroSubheadline:
      "Engineered for high-growth coaching institutes, test-prep brands, and cohort-based EdTech platforms scaling beyond manual counselor spreadsheets.",
    painPoints: [
      {
        title: "Millions of Views, Leaky Enrollment Funnels",
        detail:
          "Prospective students ask syllabus and batch questions on YouTube and Instagram without automated routing into counselor pipelines.",
      },
      {
        title: "Counselors Drowning in Unqualified Calls",
        detail:
          "Admissions teams burn hours calling cold leads who aren't eligible for the upcoming cohort or fee tier.",
      },
      {
        title: "Manual Fee Installment & Attendance Ops",
        detail:
          "Admin staff manually verify UPI/wire screenshots and chase overdue batch installments every month.",
      },
    ],
    n8nWorkflows: [
      {
        name: "Project Hermes YouTube/IG Intent Capture",
        trigger: "Student comments batch keyword on YouTube or IG Reel",
        action:
          "Sends curated syllabus brochure, runs 3-question eligibility qualifier, and books counselor call only for qualified candidates.",
        impact: "+45% counselor close rate",
      },
      {
        name: "Automated Fee Milestone & LMS Access Sync",
        trigger: "Razorpay/Stripe installment cleared or overdue",
        action:
          "Provisions cohort LMS/Discord access automatically on payment and sends polite automated fee reminders.",
        impact: "99% zero-touch fee reconciliation",
      },
      {
        name: "Local Branch Google Maps & SEO Engine",
        trigger: "Multi-city search intent for target exams/skills",
        action:
          "Deploys city-specific curriculum pages and branch GBP review workflows to capture regional admissions.",
        impact: "2.8x organic enrollment share",
      },
    ],
    recommendedSilos: [
      {
        title: "Workflow Automation (Project Hermes)",
        href: "/solutions/workflow-automation",
        reason: "Connect YouTube, Instagram, and counselor CRMs into one automated enrollment machine.",
      },
      {
        title: "Web & Software Engineering",
        href: "/solutions/web-software",
        reason: "Custom student portals, test engines, and fast cohort landing pages.",
      },
    ],
    benchmarkRoi: "2.4x higher counselor productivity & lower cost-per-enrollment",
    complianceNote:
      "Includes CA-ready multi-installment revenue recognition and GST invoice automation.",
  },
  {
    slug: "hospitality",
    name: "Hotels & Luxury Hospitality",
    shortName: "Hospitality",
    seoTitle:
      "Direct Hotel Booking Engines, Local SEO & Concierge Automation | AUTOMATEA",
    seoDescription:
      "Shift bookings away from 20% OTA commissions to direct web reservations, Top-3 Google Maps rankings, and automated guest concierge workflows.",
    heroHeadline:
      "Reclaim 18–25% OTA Commissions with Direct Booking Engines & Automated Concierge.",
    heroSubheadline:
      "Engineered for boutique resorts, heritage hotels, and hospitality groups seeking direct corporate retreats, wedding inquiries, and higher RevPAR.",
    painPoints: [
      {
        title: "Heavy Margin Loss to OTAs",
        detail:
          "High commission fees go to booking aggregators because your direct website loads slowly or lacks instant inquiry/corporate quote flows.",
      },
      {
        title: "Lost Banquet, Wedding & Corporate Retreat Leads",
        detail:
          "High-ticket group event inquiries wait days for a custom PDF proposal, pushing planners to competing properties.",
      },
      {
        title: "Untapped Post-Stay Loyalty & Reviews",
        detail:
          "Delighted guests check out without leaving Google Map reviews or receiving direct repeat-stay offers.",
      },
    ],
    n8nWorkflows: [
      {
        name: "60-Second Corporate & Wedding Proposal Generator",
        trigger: "Event inquiry submitted (dates, pax, room count)",
        action:
          "Computes seasonal tier pricing, generates branded lookbook PDF proposal, and notifies banquet sales head immediately.",
        impact: "5x faster event quote turnaround",
      },
      {
        name: "WhatsApp Pre-Arrival & Upsell Concierge",
        trigger: "72 hours prior to guest check-in",
        action:
          "Shares digital check-in, airport transfer options, spa/dining reservations, and room upgrade offers.",
        impact: "+19% ancillary guest spend",
      },
      {
        name: "Checkout Review & Direct-Book Loyalty Loop",
        trigger: "PMS checkout completed",
        action:
          "Captures stay sentiment, routes positive reviews to Google Maps, and issues direct-booking VIP member code.",
        impact: "+35% direct repeat stays",
      },
    ],
    recommendedSilos: [
      {
        title: "Search & Visibility (Local SEO)",
        href: "/solutions/search-visibility",
        reason: "Rank directly on Google Maps and capture organic destination searches.",
      },
      {
        title: "Web & Software Engineering",
        href: "/solutions/web-software",
        reason: "High-converting direct showcase and group event configurator.",
      },
    ],
    benchmarkRoi: "18–25% margin saved per shifted direct reservation",
    complianceNote:
      "Multi-property revenue and tax reconciliation structured for hospitality groups.",
  },
  {
    slug: "manufacturing",
    name: "Manufacturing & Distribution",
    shortName: "Manufacturing",
    seoTitle:
      "Manufacturing B2B Portals, ERP Automation & Outbound Leads | AUTOMATEA",
    seoDescription:
      "Automate distributor order portals, RFQ-to-ERP pipelines, and B2B buyer acquisition for modern manufacturing and industrial firms.",
    heroHeadline:
      "Modernize Distributor Ordering & Capture Global B2B OEM Contracts.",
    heroSubheadline:
      "Built for precision manufacturers, industrial suppliers, and B2B distributors replacing PDF catalogs and manual purchase order entry.",
    painPoints: [
      {
        title: "Phone & WhatsApp Distributor Orders Causing Errors",
        detail:
          "Inside sales teams manually re-key SKU quantities from handwritten notes and WhatsApp photos into ERP systems.",
      },
      {
        title: "Slow Technical RFQ Turnaround",
        detail:
          "International and enterprise OEM buyers move on when custom specification quotes take a full week.",
      },
      {
        title: "Invisible Digital Footprint for High-Intent Industrial Buyers",
        detail:
          "Procurement managers searching for ISO-certified suppliers rarely find legacy brochure websites.",
      },
    ],
    n8nWorkflows: [
      {
        name: "B2B Distributor Self-Serve PO -> ERP Sync",
        trigger: "Dealer places bulk reorder via custom Next.js portal",
        action:
          "Applies tier credit limit checks, pushes Sales Order to ERP/SAP/Tally, and emails proforma invoice automatically.",
        impact: "92% drop in order-entry errors",
      },
      {
        name: "Outbound OEM Procurement Pipeline",
        trigger: "Target industrial buyer list enriched by geography & NAICS/HSN code",
        action:
          "Launches technical capability outreach and routes spec-sheet requests directly to sales engineers.",
        impact: "Consistent new B2B distributor accounts",
      },
      {
        name: "Project Jarvis Production & Receivables Alert",
        trigger: "Daily inventory threshold or 45-day dealer credit breach",
        action:
          "Alerts procurement and finance with reorder recommendations and automated payment follow-ups.",
        impact: "Tighter working capital cycle",
      },
    ],
    recommendedSilos: [
      {
        title: "Web & Software Engineering",
        href: "/solutions/web-software",
        reason: "Custom B2B dealer portal with tier pricing, MOQ rules, and live stock visibility.",
      },
      {
        title: "Acquisition & Scale",
        href: "/solutions/acquisition-scale",
        reason: "Target domestic and export OEM procurement directors systematically.",
      },
    ],
    benchmarkRoi: "40+ hrs/week saved across order entry & receivables chasing",
    complianceNote:
      "CA-verified credit limit logic, GST/export documentation hooks, and audit trails.",
  },
  {
    slug: "financial-advisors",
    name: "Wealth Management & FinTech",
    shortName: "Wealth & FinTech",
    seoTitle:
      "FinTech Engineering, Compliant Lead Routing & Client Portals | AUTOMATEA",
    seoDescription:
      "Engineer compliant wealth advisory portals, automate HNI onboarding with CA/CS oversight, and convert educational content into AUM meetings.",
    heroHeadline:
      "Turn Financial Education Content into Compliant HNI Advisory Mandates.",
    heroSubheadline:
      "Engineered by IIT builders alongside Chartered Accountants & Company Secretaries: ultra-secure advisory dashboards, Project Hermes lead qualification, and compliant onboarding.",
    painPoints: [
      {
        title: "Educational Content Not Converting to AUM",
        detail:
          "High-net-worth viewers watch YouTube breakdowns and LinkedIn posts without a frictionless, compliant path to book a portfolio review.",
      },
      {
        title: "Manual KYC & Suitability Onboarding",
        detail:
          "Prospects drop off mid-onboarding when risk profiling, disclosures, and document collection happen over clunky PDF attachments.",
      },
      {
        title: "Strict Regulatory & Audit Risk",
        detail:
          "Generic marketing agencies ignore financial disclosure standards, putting advisory licenses at unnecessary risk.",
      },
    ],
    n8nWorkflows: [
      {
        name: "Project Hermes HNI Intent & Qualification Gate",
        trigger: "YouTube/LinkedIn viewer clicks portfolio diagnostic or comments",
        action:
          "Guides prospect through compliant AUM/goal triage and schedules qualified advisory calls directly onto senior partner calendars.",
        impact: "3x qualified HNI discovery calls",
      },
      {
        name: "Automated KYC & Risk Profile Vault",
        trigger: "Prospect accepts advisory mandate",
        action:
          "Collects structured KYC, logs timestamped risk suitability consent, and syncs clean dossier into practice CRM.",
        impact: "Zero incomplete compliance files",
      },
      {
        name: "Project Jarvis Quarterly Portfolio Brief Prep",
        trigger: "Quarter-end schedule",
        action:
          "Aggregates client asset allocation snapshots and tax-loss harvesting flags for advisor review prior to client calls.",
        impact: "12 hrs saved per advisor weekly",
      },
    ],
    recommendedSilos: [
      {
        title: "Workflow Automation (Project Hermes & Jarvis)",
        href: "/solutions/workflow-automation",
        reason: "Capture high-net-worth intent from social education and streamline compliance prep.",
      },
      {
        title: "Web & Software Engineering",
        href: "/solutions/web-software",
        reason: "Interactive wealth calculators, secure client portals, and enterprise authority.",
      },
    ],
    benchmarkRoi: "2.6x higher qualified discovery-to-mandate conversion rate",
    complianceNote:
      "Architected with CS/CA governance for timestamped consent logs and regulatory clarity.",
  },
];

export function getIndustryBySlug(slug: string): IndustryNiche | undefined {
  return INDUSTRIES.find((industry) => industry.slug === slug);
}

