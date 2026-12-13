import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, Sparkles } from "lucide-react";
import { SERVICE_SILOS } from "@/data/services";
import { GROWTH_PARTNER_TIER } from "@/data/pricing";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PriceDisplay } from "@/components/ui/PriceDisplay";
import { RevealOnScroll } from "@/components/ui/MotionPrimitives";

export function TwoPathsSection() {
  return (
    <section
      id="two-paths"
      aria-labelledby="two-paths-heading"
      className="border-b border-[#2E323B] bg-[#111215] py-20 text-[#F8F9FA] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Two Engagement Paths"
          titleId="two-paths-heading"
          title="Solve One Bottleneck Fast — Or Outsource Your Entire Tech & Growth Stack."
          subtitle="Choose precision a-la-carte execution for an urgent system upgrade, or partner with our collective as your Fractional CTO & Growth Department."
          surface="dark"
          align="center"
        />

        <RevealOnScroll className="mt-14">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">
            {/* Path A — Targeted Solutions */}
            <article className="flex h-full flex-col justify-between rounded-2xl border border-[#2E323B] bg-[#1B1D22] p-6 shadow-xl sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-md border border-[#2E323B] bg-[#131519] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#F8F9FA]">
                    <Layers
                      className="h-3.5 w-3.5 text-[#FFD60A]"
                      aria-hidden="true"
                    />
                    Path A — A La Carte
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#B8BEC8]">
                    Fixed Scope Sprints
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold text-[#F8F9FA] sm:text-3xl">
                  Targeted Solutions
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CBD2DC] sm:text-base">
                  Deploy our engineers on a specific operational bottleneck: Web
                  &amp; SaaS Engineering, n8n Workflow Automation, Technical SEO
                  &amp; Maps, or Outbound Lead Generation.
                </p>

                <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {SERVICE_SILOS.map((silo) => (
                    <Link
                      key={silo.slug}
                      href={silo.href}
                      className="group flex flex-col justify-between rounded-xl border border-[#2E323B] bg-[#131519] p-4 transition-all hover:border-[#FFD60A]/80 hover:bg-[#16181E]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-display text-base font-bold text-[#F8F9FA] transition-colors group-hover:text-[#FFD60A]">
                            {silo.title}
                          </h4>
                          <ArrowRight
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#B8BEC8] transition-all group-hover:translate-x-0.5 group-hover:text-[#FFD60A]"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#B8BEC8]">
                          {silo.services.map((s) => s.name).join(", ")}
                        </p>
                      </div>
                      <div className="mt-4 border-t border-[#2E323B] pt-2.5 text-xs font-medium text-[#CBD2DC]">
                        Starting at{" "}
                        <PriceDisplay
                          price={silo.startingPrice}
                          className="font-bold text-[#FFD60A]"
                        />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#2E323B] pt-6">
                <Link
                  href="/pricing"
                  className="text-sm font-semibold text-[#CBD2DC] underline underline-offset-4 transition-colors hover:text-[#FFD60A]"
                >
                  Compare all pricing &amp; 48h Paid Blueprint
                </Link>
                <Link
                  href="/contact?model=targeted-solution"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#FFD60A]/70 bg-[#131519] px-5 py-3 text-sm font-bold text-[#F8F9FA] transition-colors hover:bg-[#FFD60A] hover:text-[#111215]"
                >
                  <span>Scope Targeted Solution</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Path B — Growth Partner Retainer */}
            <article className="flex h-full flex-col justify-between rounded-2xl border-2 border-[#FFD60A] bg-[#1B1D22] p-6 text-[#F8F9FA] shadow-[0_0_40px_-14px_rgba(255,214,10,0.25)] sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-md bg-[#FFD60A] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#111215]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Path B — Flagship Ecosystem
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#FFD60A]">
                    Limited Cohorts
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold text-[#F8F9FA] sm:text-3xl">
                  Growth Partner Retainer
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CBD2DC] sm:text-base">
                  Hire an entire elite tech &amp; growth department as your{" "}
                  <strong className="text-[#F8F9FA]">
                    Fractional CTO &amp; Growth Team
                  </strong>
                  . One unified pod across code, AI automation, SEO, and revenue
                  operations.
                </p>

                <div className="mt-6 rounded-xl border border-[#2E323B] bg-[#131519] p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#B8BEC8]">
                    Retainer Investment
                  </div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-sm text-[#CBD2DC]">Starting at</span>
                    <PriceDisplay
                      price={GROWTH_PARTNER_TIER.price}
                      className="text-2xl font-bold text-[#FFD60A] sm:text-3xl"
                    />
                  </div>
                </div>

                <ul className="mt-6 space-y-3.5 text-sm text-[#F8F9FA]">
                  {GROWTH_PARTNER_TIER.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD60A]"
                        aria-hidden="true"
                      />
                      <span className="text-[#CBD2DC]">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 space-y-3 border-t border-[#2E323B] pt-6">
                <Link
                  href="/growth-partner"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#FFD60A] px-5 py-3.5 text-sm font-bold text-[#111215] transition-all hover:bg-[#ffe142]"
                >
                  <span>Explore The AUTOMATEA Ecosystem</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact?model=growth-partner"
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#2E323B] bg-[#131519] px-5 py-3 text-sm font-semibold text-[#F8F9FA] transition-colors hover:border-[#FFD60A]"
                >
                  <span>Apply for Partnership</span>
                </Link>
              </div>
            </article>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
