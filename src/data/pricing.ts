import type { DualPrice } from "@/context/CurrencyContext";
import { SERVICE_SILOS } from "./services";

export interface PricingTier {
  id: string;
  badge: string;
  name: string;
  subtitle: string;
  price: DualPrice;
  deliveryLabel: string;
  highlighted?: boolean;
  guaranteeBadge?: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PAID_BLUEPRINT_TIER: PricingTier = {
  id: "paid-blueprint",
  badge: "Tier 1 — Low-Friction Entry",
  name: "Paid Tech & Automation Blueprint",
  subtitle:
    "Complete technical & financial bottleneck audit by our IIT engineers and CA/CS consultants + step-by-step execution roadmap.",
  price: { usd: 75, inr: 5999 },
  deliveryLabel: "One-Time | 48-Hour Delivery",
  guaranteeBadge:
    "100% Deductible from your first project or Growth Partner Retainer.",
  features: [
    "Deep-dive architecture & Core Web Vitals codebase audit",
    "Workflow automation map identifying 70%+ manual time savings",
    "CA/CS unit economics & ROI payback projection sheet",
    "Prioritized 90-day implementation blueprint (yours to keep)",
  ],
  ctaLabel: "Book 48-Hour Tech Blueprint",
  ctaHref: "/contact?model=paid-audit",
};

export const GROWTH_PARTNER_TIER: PricingTier = {
  id: "growth-partner",
  badge: "Flagship Ecosystem",
  name: "Growth Partner Retainer",
  subtitle:
    "The AUTOMATEA Ecosystem — hire an entire elite IIT engineering, n8n automation, SEO, and CA-strategized growth department.",
  price: { usd: 2400, inr: 200000 },
  deliveryLabel: "Fractional CTO & Full-Stack Growth Team",
  highlighted: true,
  features: [
    "Dedicated IIT software engineering & Next.js / SaaS velocity",
    "Custom n8n workflows + Project Hermes & Project Jarvis deployment",
    "Full-stack Technical SEO, Local Maps & Outbound Lead Generation",
    "CA & CS unit economics governance & bi-weekly executive sprints",
  ],
  ctaLabel: "Apply for Partnership",
  ctaHref: "/contact?model=growth-partner",
};

export const TARGETED_SOLUTION_CARDS = SERVICE_SILOS.map((silo) => ({
  slug: silo.slug,
  title: silo.title,
  summary: silo.summary,
  price: silo.startingPrice,
  deliveryCadence: silo.deliveryCadence,
  href: silo.href,
  services: silo.services.map((s) => s.name),
}));

export const BUDGET_OPTIONS: Record<"USD" | "INR", string[]> = {
  USD: [
    "$75 — 48-Hour Paid Tech Blueprint",
    "$250 – $600 — SEO, Workflow Automation, or Web Sprint",
    "$600 – $1,800 — Custom Web App / Full-Stack Build",
    "$2,400 — Growth Partner Retainer",
  ],
  INR: [
    "₹5,999 — 48-Hour Paid Tech Blueprint",
    "₹20,000 – ₹50,000 — SEO, Workflow Automation, or Web Sprint",
    "₹50,000 – ₹1,50,000 — Custom Web App / Full-Stack Build",
    "₹2,00,000 — Growth Partner Retainer",
  ],
};

export const PRICING_FAQS: FaqItem[] = [
  {
    question: "How is engagement pricing scoped without surprise billing?",
    answer:
      "Every B2B operation has a different legacy stack, API landscape, and compliance footprint. Rather than forcing clients into rigid cookie-cutter packages that hide vital integrations behind surprise change orders, our IIT engineers and CAs scope fixed-milestone deliverables upfront after auditing your systems.",
  },
  {
    question: "How does the 100% Deductible Guarantee on the 48-Hour Blueprint work?",
    answer:
      "You pay ₹5,999 (or $75) upfront for an actionable 48-hour technical and ROI blueprint. If you engage AUTOMATEA for any Targeted Solution or Growth Partner Retainer within 30 days, the full blueprint fee is credited 100% toward your first invoice.",
  },
  {
    question: "Who owns the source code, n8n workflows, and cloud infrastructure?",
    answer:
      "You do — 100%. Unlike agencies that lock clients into proprietary middleware or per-seat SaaS markups, we deploy Next.js repositories, FastAPI services, and self-hosted n8n workflows directly into your GitHub, cloud VPC, and accounts with complete IP transfer governed by CS-drafted contracts.",
  },
  {
    question: "How quickly does the Growth Partner Retainer replace an in-house department?",
    answer:
      "Onboarding begins within 72 hours. Week 1 establishes telemetry, Technical SEO fixes, and your first high-ROI n8n/Project Hermes automations. By Week 4, web engineering velocity, automated CRM routing, and outbound B2B booking pipelines run concurrently under a single Fractional CTO & Growth leadership pod.",
  },
  {
    question: "Can we switch between USD ($) and INR (₹) billing?",
    answer:
      "Yes. AUTOMATEA serves founders across North America, Europe, the Middle East, and India. Use the USD/INR toggle in the header to view transparent regional pricing, with compliant cross-border or domestic GST invoicing overseen by our Chartered Accountants.",
  },
];
