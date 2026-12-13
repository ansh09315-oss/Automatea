import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import { PAID_BLUEPRINT_TIER } from "@/data/pricing";
import { SERVICE_SILOS, type ServiceSilo } from "@/data/services";
import { BentoCard, BentoGrid } from "@/components/ui/BentoGrid";
import { PriceDisplay } from "@/components/ui/PriceDisplay";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CurrencyToggle } from "@/components/ui/CurrencyToggle";
import { JsonLd, buildServiceSchema } from "@/components/seo/JsonLd";

interface SiloPageTemplateProps {
  silo: ServiceSilo;
  children?: React.ReactNode;
}

export function SiloPageTemplate({ silo, children }: SiloPageTemplateProps) {
  const adjacentSolutions = SERVICE_SILOS.filter(
    (item) => item.slug !== silo.slug
  );

  return (
    <>
      <JsonLd
        data={buildServiceSchema({
          name: `${silo.title} — AUTOMATEA`,
          description: silo.seoDescription,
          url: silo.href,
          priceUsd: silo.startingPrice.usd,
          serviceType: silo.title,
        })}
      />

      {/* Pain-Point Hero */}
      <section className="relative isolate overflow-hidden border-b border-[#34383F] bg-[#1C1E21] py-16 text-[#F8F9FA] sm:py-24">
        <div
          aria-hidden="true"
          className="bg-architectural-grid pointer-events-none absolute inset-0 -z-10 opacity-45"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center rounded-md border border-[#34383F] bg-[#2A2D32] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#FFD60A]">
              <span>{silo.title}</span>
            </div>
            <CurrencyToggle variant="dark" size="sm" />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#F8F9FA] sm:text-5xl lg:leading-[1.1]">
                {silo.heroHeadline}
              </h1>
              <p className="mt-5 rounded-xl border-l-2 border-[#FFD60A] bg-[#2A2D32]/70 p-4 text-sm leading-relaxed text-[#CBD2DC] sm:text-base">
                <strong className="text-[#F8F9FA]">The Bottleneck: </strong>
                {silo.painPoint}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#B8BEC8]">
                {silo.summary}
              </p>

              {/* Tech Stack Badges */}
              <div
                aria-label="Core technology stack"
                className="mt-7 flex flex-wrap gap-2"
              >
                {silo.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#34383F] bg-[#2A2D32] px-3 py-1.5 font-mono text-xs font-medium text-[#F8F9FA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Pricing Anchor Card */}
            <aside className="rounded-2xl border-2 border-[#FFD60A] bg-[#2A2D32]/90 p-6 shadow-xl lg:col-span-4">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#FFD60A]">
                Starting At
              </div>
              <div className="mt-2">
                <PriceDisplay
                  price={silo.startingPrice}
                  className="text-3xl font-bold text-[#F8F9FA] sm:text-4xl"
                />
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs text-[#CBD2DC]">
                <Clock className="h-4 w-4 text-[#FFD60A]" aria-hidden="true" />
                <span>{silo.deliveryCadence}</span>
              </div>
              <div className="mt-2 flex items-center gap-2 text-xs text-[#CBD2DC]">
                <ShieldCheck
                  className="h-4 w-4 text-[#FFD60A]"
                  aria-hidden="true"
                />
                <span>100% IP Ownership &amp; CA-Audited Scope</span>
              </div>

              <div className="mt-6 space-y-2.5">
                <Link
                  href="/contact?model=targeted-solution"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FFD60A] px-5 py-3.5 text-sm font-bold text-[#1C1E21] transition-all hover:bg-[#ffe142]"
                >
                  <span>Book Strategy Call</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact?model=paid-audit"
                  className="flex w-full items-center justify-center gap-1 rounded-xl border border-[#34383F] bg-[#1C1E21] px-4 py-2.5 text-xs font-semibold text-[#F8F9FA] hover:border-[#FFD60A]"
                >
                  <span>Start with 48h Paid Blueprint (</span>
                  <PriceDisplay
                    price={PAID_BLUEPRINT_TIER.price}
                    className="text-[#FFD60A]"
                  />
                  <span>)</span>
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Bento Grid of Services (Graphite Black #1C1E21) */}
      <section className="bg-[#1C1E21] py-20 text-[#F8F9FA] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Service Breakdown"
            title={`What We Engineer Under ${silo.title}`}
            subtitle="Every capability below is scoped with clean technical documentation, measurable KPIs, and direct engineering accountability."
            surface="dark"
          />

          <BentoGrid className="mt-12">
            {silo.services.map((service, idx) => (
              <BentoCard
                key={service.id}
                id={service.id}
                surface="dark"
                highlighted={idx === 0}
              >
                <div>
                  {service.metricHighlight && (
                    <div className="inline-flex items-center rounded-md border border-[#34383F] bg-[#1C1E21] px-2.5 py-1 text-xs font-semibold text-[#FFD60A]">
                      {service.metricHighlight}
                    </div>
                  )}
                  <h3 className="mt-4 font-display text-xl font-bold text-[#F8F9FA]">
                    {service.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#B8BEC8]">
                    {service.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#CBD2DC]">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#34383F] pt-4 text-xs text-[#F8F9FA]">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFD60A]"
                          aria-hidden="true"
                        />
                        <span className="text-[#CBD2DC]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-3">
                  <Link
                    href="/contact?model=targeted-solution"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FFD60A] hover:underline"
                  >
                    <span>Scope {service.name}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </BentoCard>
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* Optional Service-Specific Deep Section (e.g., Project Hermes & Jarvis) */}
      {children}

      {/* Adjacent Solutions Navigation & Ecosystem Upgrade */}
      <section className="border-t border-[#34383F] bg-[#1C1E21] py-16 text-[#F8F9FA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FFD60A]">
                Explore Adjacent Solutions
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#F8F9FA]">
                Need Multiple Systems Working Together?
              </h2>
            </div>
            <Link
              href="/growth-partner"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#FFD60A] hover:underline"
            >
              <span>See Full Growth Partner Ecosystem</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {adjacentSolutions.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="group rounded-2xl border border-[#34383F] bg-[#2A2D32]/75 p-5 transition-all hover:border-[#FFD60A]"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[#B8BEC8]">
                  <span className="font-semibold uppercase tracking-wider text-[#CBD2DC]">
                    {item.shortTitle}
                  </span>
                  <PriceDisplay
                    price={item.startingPrice}
                    className="font-semibold text-[#FFD60A]"
                  />
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-[#F8F9FA] group-hover:text-[#FFD60A]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#B8BEC8]">
                  {item.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
