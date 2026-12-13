import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import {
  GROWTH_PARTNER_TIER,
  PAID_BLUEPRINT_TIER,
  PRICING_FAQS,
  TARGETED_SOLUTION_CARDS,
} from "@/data/pricing";
import { CurrencyToggle } from "@/components/ui/CurrencyToggle";
import { PriceDisplay } from "@/components/ui/PriceDisplay";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/pricing/FaqAccordion";

export const metadata: Metadata = {
  title: "Hybrid Pricing — Paid Blueprint, A La Carte & Growth Partner",
  description:
    "Transparent USD and INR pricing across our 48-Hour Paid Tech Blueprint (₹5,999 / $75, 100% deductible), Targeted Solutions, and Growth Partner Retainer (₹2,00,000).",
  alternates: {
    canonical: "/pricing",
  },
};

export default function PricingPage() {
  return (
    <>
      {/* Header + Prominent USD/INR Toggle */}
      <section className="border-b border-[#34383F] bg-[#1C1E21] py-16 text-[#F8F9FA] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <SectionHeading
              as="h1"
              align="center"
              eyebrow="Transparent Hybrid Pricing"
              title="Start With a 48-Hour Blueprint, Solve One Bottleneck, or Partner Full-Stack."
              subtitle="Every engagement is backed by deterministic scope, zero surprise change orders, and clear USD / INR regional billing."
              surface="dark"
            />
            <div className="mt-8 flex flex-col items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#B8BEC8]">
                Select Billing Currency
              </span>
              <CurrencyToggle variant="dark" size="md" />
            </div>
          </div>

          {/* Tier 1 + Tier 3 Top Cards */}
          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Tier 1: Paid Tech & Automation Blueprint */}
            <article className="flex flex-col justify-between rounded-2xl border border-[#34383F] bg-[#2A2D32]/90 p-7 sm:p-9 lg:col-span-6">
              <div>
                <span className="inline-flex items-center rounded-md border border-[#34383F] bg-[#1C1E21] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#F8F9FA]">
                  {PAID_BLUEPRINT_TIER.badge}
                </span>
                <h2 className="mt-4 font-display text-2xl font-bold text-[#F8F9FA] sm:text-3xl">
                  {PAID_BLUEPRINT_TIER.name}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CBD2DC] sm:text-base">
                  {PAID_BLUEPRINT_TIER.subtitle}
                </p>

                <div className="mt-6 flex flex-wrap items-baseline gap-3">
                  <PriceDisplay
                    price={PAID_BLUEPRINT_TIER.price}
                    className="text-4xl font-bold text-[#F8F9FA]"
                  />
                  <span className="text-sm text-[#B8BEC8]">
                    {PAID_BLUEPRINT_TIER.deliveryLabel}
                  </span>
                </div>

                {PAID_BLUEPRINT_TIER.guaranteeBadge && (
                  <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#FFD60A]/60 bg-[#FFD60A]/10 px-4 py-2.5 text-xs font-bold text-[#FFD60A] sm:text-sm">
                    <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{PAID_BLUEPRINT_TIER.guaranteeBadge}</span>
                  </div>
                )}

                <ul className="mt-6 space-y-3 border-t border-[#34383F] pt-6 text-sm text-[#CBD2DC]">
                  {PAID_BLUEPRINT_TIER.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD60A]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <Link
                  href={PAID_BLUEPRINT_TIER.ctaHref}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#F8F9FA]/40 bg-[#1C1E21] px-5 py-3.5 text-sm font-bold text-[#F8F9FA] transition-colors hover:border-[#FFD60A] hover:text-[#FFD60A]"
                >
                  <span>{PAID_BLUEPRINT_TIER.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Flagship Ecosystem: Growth Partner Retainer (Highlighted in Sunshine Yellow) */}
            <article className="flex flex-col justify-between rounded-2xl border-2 border-[#FFD60A] bg-[#1C1E21] p-7 shadow-[0_0_48px_-12px_rgba(255,214,10,0.35)] sm:p-9 lg:col-span-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#FFD60A] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1C1E21]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    {GROWTH_PARTNER_TIER.badge}
                  </span>
                  <span className="text-xs font-semibold text-[#FFD60A]">
                    Most Comprehensive
                  </span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-bold text-[#F8F9FA] sm:text-3xl">
                  {GROWTH_PARTNER_TIER.name}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CBD2DC] sm:text-base">
                  {GROWTH_PARTNER_TIER.subtitle}
                </p>

                <div className="mt-6 flex flex-wrap items-baseline gap-2.5">
                  <PriceDisplay
                    price={GROWTH_PARTNER_TIER.price}
                    className="text-4xl font-bold text-[#FFD60A]"
                  />
                </div>
                <p className="mt-1 text-xs text-[#B8BEC8]">
                  {GROWTH_PARTNER_TIER.deliveryLabel}
                </p>

                <ul className="mt-6 space-y-3 border-t border-[#34383F] pt-6 text-sm text-[#CBD2DC]">
                  {GROWTH_PARTNER_TIER.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD60A]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 space-y-2.5 pt-2">
                <Link
                  href={GROWTH_PARTNER_TIER.ctaHref}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FFD60A] px-5 py-3.5 text-sm font-bold text-[#1C1E21] transition-all hover:bg-[#ffe142]"
                >
                  <span>Apply for Partnership</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/growth-partner"
                  className="flex w-full items-center justify-center text-xs font-semibold text-[#CBD2DC] hover:text-[#FFD60A]"
                >
                  Inspect Full Ecosystem Architecture &rarr;
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Targeted Solutions (A La Carte) — Graphite Black #1C1E21 */}
      <section className="bg-[#1C1E21] py-20 text-[#F8F9FA] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Targeted Solutions (A La Carte)"
            title="Transparent Investment Across All Engineering & Growth Services"
            subtitle="Ideal when you want to solve one high-ROI bottleneck immediately with clear scope boundaries."
            surface="dark"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {TARGETED_SOLUTION_CARDS.map((card) => (
              <article
                key={card.slug}
                className="flex flex-col justify-between rounded-2xl border border-[#34383F] bg-[#2A2D32]/85 p-6 shadow-sm transition-all hover:border-[#FFD60A]/80"
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-[#F8F9FA]">
                    {card.title}
                  </h3>
                  <div className="mt-4 rounded-xl border border-[#34383F] bg-[#1C1E21] p-3.5 text-[#F8F9FA]">
                    <PriceDisplay
                      price={card.price}
                      className="block text-xl font-bold text-[#FFD60A]"
                    />
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-[#CBD2DC]">
                    {card.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-[#34383F] pt-3 text-xs font-medium text-[#F8F9FA]">
                    {card.services.map((name) => (
                      <li key={name}>{name}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FFD60A] hover:underline"
                  >
                    <span>Explore Solution</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="border-t border-[#34383F] bg-[#1C1E21] py-20 text-[#F8F9FA] sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Pricing Clarity"
            title="Transparent Scope, Blueprint Guarantee & Zero Surprise Billing"
            subtitle="Answers on scoping, 100% blueprint deductibility, IP ownership, and dual-currency governance."
            surface="dark"
            align="center"
          />

          <div className="mt-10">
            <FaqAccordion items={PRICING_FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}
