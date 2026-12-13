import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { GROWTH_PARTNER_TIER } from "@/data/pricing";
import { EcosystemFlowDiagram } from "@/components/growth/EcosystemFlowDiagram";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CurrencyToggle } from "@/components/ui/CurrencyToggle";
import { PriceDisplay } from "@/components/ui/PriceDisplay";
import { JsonLd, buildServiceSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Growth Partner Retainer — The AUTOMATEA Ecosystem",
  description:
    "Hire an entire elite IIT engineering, n8n automation, Technical SEO, and CA-strategized growth department as your Fractional CTO & Growth Partner.",
  alternates: {
    canonical: "/growth-partner",
  },
};

const IN_HOUSE_VS_AUTOMATEA = [
  {
    role: "Senior Full-Stack Engineer + Fractional CTO",
    inHouse: "High fixed payroll, 3-month hiring delay & equity dilution",
    automatea: "Immediate IIT engineering pod shipping Next.js & FastAPI weekly",
  },
  {
    role: "n8n & AI Automation Architect",
    inHouse: "Siloed freelancers building fragile Zapier glue",
    automatea: "Self-hosted n8n + Project Hermes & Project Jarvis deployed in VPC",
  },
  {
    role: "Technical SEO & B2B Acquisition Lead",
    inHouse: "Disconnected marketing agency chasing vanity impressions",
    automatea: "Programmatic SEO, Google Maps & outbound strategy call engine",
  },
  {
    role: "Financial & Compliance Oversight",
    inHouse: "Zero visibility connecting tech spend to EBITDA payback",
    automatea: "CA & CS strategic governance with IP protection & ROI metrics",
  },
];

export default function GrowthPartnerPage() {
  return (
    <>
      <JsonLd
        data={buildServiceSchema({
          name: "The AUTOMATEA Ecosystem — Growth Partner Retainer",
          description:
            "Fractional CTO, Automation Engineering & B2B Growth Partner Retainer.",
          url: "/growth-partner",
          priceUsd: GROWTH_PARTNER_TIER.price.usd,
          serviceType: "Fractional CTO & B2B Growth Retainer",
        })}
      />

      {/* Hero */}
      <section className="border-b border-[#34383F] bg-[#1C1E21] py-16 text-[#F8F9FA] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFD60A] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#1C1E21]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>The AUTOMATEA Ecosystem</span>
            </div>
            <CurrencyToggle variant="dark" size="sm" />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#F8F9FA] sm:text-5xl lg:leading-[1.08]">
                Replace an Entire In-House Tech &amp; Marketing Department with
                One Accountable Collective.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#CBD2DC] sm:text-lg">
                Stop coordinating disconnected web freelancers, automation
                contractors, and SEO agencies. The Growth Partner retainer embeds
                IIT engineers, AI architects, and Chartered Accountants directly
                into your revenue roadmap.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact?model=growth-partner"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FFD60A] px-6 py-4 text-base font-bold text-[#1C1E21] shadow-lg transition-all hover:bg-[#ffe142]"
                >
                  <span>Apply for Partnership</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#34383F] bg-[#2A2D32] px-6 py-4 text-base font-semibold text-[#F8F9FA] hover:border-[#FFD60A]"
                >
                  <span>Review Verified Case Studies</span>
                </Link>
              </div>
            </div>

            <aside className="rounded-2xl border-2 border-[#FFD60A] bg-[#2A2D32]/90 p-7 shadow-2xl lg:col-span-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#FFD60A]">
                Growth Partner Retainer
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <PriceDisplay
                  price={GROWTH_PARTNER_TIER.price}
                  className="text-3xl font-bold text-[#F8F9FA] sm:text-4xl"
                />
              </div>
              <ul className="mt-5 space-y-2.5 border-t border-[#34383F] pt-5 text-sm text-[#CBD2DC]">
                {GROWTH_PARTNER_TIER.features.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD60A]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          {/* Visual Flow Diagram */}
          <div className="mt-16">
            <EcosystemFlowDiagram />
          </div>
        </div>
      </section>

      {/* Department Replacement Comparison (Graphite Black #1C1E21 background + 4 Inverted White Boxes) */}
      <section className="bg-[#1C1E21] py-20 text-[#F8F9FA] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Department Economics"
            title="Why High-Margin Founders Choose an Embedded Collective Over Fragmented Hiring."
            subtitle="One integrated pod at a fraction of senior US/India multi-hire payroll—with zero onboarding lag and full IP retention."
            surface="dark"
          />

          <div className="mt-12 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">
            {IN_HOUSE_VS_AUTOMATEA.map((row) => (
              <article
                key={row.role}
                className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E6EC] bg-[#F8F9FA] p-6 text-[#1C1E21] shadow-lg"
              >
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#1C1E21]">
                  <Users className="h-4 w-4 shrink-0 text-[#1C1E21]" aria-hidden="true" />
                  <h3>{row.role}</h3>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#DCE1E7] bg-white p-3.5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#4B525D]">
                      Traditional Hiring
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#4B525D]">
                      {row.inHouse}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#1C1E21] bg-[#1C1E21] p-3.5 text-[#F8F9FA]">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#FFD60A]">
                      The AUTOMATEA Ecosystem
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#CBD2DC]">
                      {row.automatea}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border-2 border-[#FFD60A] bg-[#2A2D32] p-8 text-[#F8F9FA] sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FFD60A]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Capped Concurrent Partners</span>
              </div>
              <h3 className="font-display text-2xl font-bold">
                Ready to Deploy Your Fractional Tech &amp; Growth Pod?
              </h3>
              <p className="text-sm text-[#CBD2DC]">
                We onboard only 2 new Growth Partners per quarter to protect
                principal engineering bandwidth.
              </p>
            </div>
            <Link
              href="/contact?model=growth-partner"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#FFD60A] px-6 py-3.5 text-sm font-bold text-[#1C1E21] hover:bg-[#ffe142]"
            >
              <span>Apply for Partnership</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
