import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, TrendingUp } from "lucide-react";
import { CASE_STUDIES } from "@/data/case-studies";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Work & B2B Case Studies — Problem -> Solution -> Impact",
  description:
    "Verified B2B engineering, n8n/Project Hermes workflow automation, and Local SEO + Lead Gen case studies structured around measurable business impact.",
  alternates: {
    canonical: "/work",
  },
};

export default function WorkPage() {
  return (
    <>
      <section className="border-b border-[#34383F] bg-[#1C1E21] py-16 text-[#F8F9FA] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Verified Case Architecture"
            title="Problem → Architecture → Measurable Impact."
            subtitle="No decorative Dribbble shots or vanity slides. Inspect how our engineering and strategy pods eliminated operational bottlenecks across SaaS, n8n automation, and acquisition systems."
            surface="dark"
          />

          <div className="mt-14 space-y-10">
            {CASE_STUDIES.map((study) => (
              <article
                key={study.id}
                className="overflow-hidden rounded-3xl border border-[#34383F] bg-[#2A2D32]/80"
              >
                {/* Header */}
                <div className="border-b border-[#34383F] bg-[#1C1E21] p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full bg-[#FFD60A] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1C1E21]">
                        {study.category}
                      </span>
                      <span className="font-mono text-xs text-[#B8BEC8]">
                        {study.siloTag}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-[#CBD2DC]">
                      {study.clientProfile}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-bold text-[#F8F9FA] sm:text-3xl">
                    {study.headline}
                  </h2>
                </div>

                {/* 3-Column Strict Structure: Problem -> Solution -> Impact */}
                <div className="grid grid-cols-1 divide-y divide-[#34383F] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                  {/* Column 1: Problem */}
                  <div className="p-6 sm:p-8">
                    <div className="text-xs font-bold uppercase tracking-widest text-[#B8BEC8]">
                      Problem
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#CBD2DC]">
                      {study.problem.summary}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-[#34383F] pt-4 text-xs text-[#F8F9FA]">
                      {study.problem.metricsBefore.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400"
                            aria-hidden="true"
                          />
                          <span className="text-[#B8BEC8]">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Column 2: Architecture / Solution */}
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#FFD60A]">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Architecture &amp; Solution</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#CBD2DC]">
                      {study.architectureSolution.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {study.architectureSolution.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#34383F] bg-[#1C1E21] px-2 py-1 font-mono text-[11px] text-[#F8F9FA]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-5 space-y-2 border-t border-[#34383F] pt-4 text-xs text-[#CBD2DC]">
                      {study.architectureSolution.implementationSteps.map(
                        (step) => (
                          <li key={step} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFD60A]"
                              aria-hidden="true"
                            />
                            <span>{step}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  {/* Column 3: Measurable Impact */}
                  <div className="flex flex-col justify-between bg-[#1C1E21]/65 p-6 sm:p-8">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#FFD60A]">
                        <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Measurable Impact</span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#CBD2DC]">
                        {study.measurableImpact.summary}
                      </p>

                      <div className="mt-5 space-y-3">
                        {study.measurableImpact.metricsAfter.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-xl border border-[#FFD60A]/45 bg-[#2A2D32] p-3.5"
                          >
                            <div className="font-display text-2xl font-bold text-[#FFD60A] tabular-nums">
                              {metric.value}
                            </div>
                            <div className="text-xs font-medium text-[#F8F9FA]">
                              {metric.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border-2 border-[#FFD60A] bg-[#2A2D32] p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#F8F9FA]">
                Want Similar Throughput in Your Operation?
              </h3>
              <p className="mt-1 text-sm text-[#CBD2DC]">
                Schedule a 30-minute architecture &amp; ROI qualification call
                with our principal team.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#FFD60A] px-6 py-3.5 text-sm font-bold text-[#1C1E21] hover:bg-[#ffe142]"
            >
              <span>Book Strategy Call</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

