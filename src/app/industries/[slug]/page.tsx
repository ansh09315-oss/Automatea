import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { INDUSTRIES, getIndustryBySlug } from "@/data/industries";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd, buildServiceSchema } from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return INDUSTRIES.map((industry) => ({
    slug: industry.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) {
    return { title: "Industry Not Found" };
  }

  return {
    title: industry.seoTitle,
    description: industry.seoDescription,
    alternates: {
      canonical: `/industries/${industry.slug}`,
    },
  };
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  const otherIndustries = INDUSTRIES.filter(
    (item) => item.slug !== industry.slug
  ).slice(0, 4);

  return (
    <>
      <JsonLd
        data={buildServiceSchema({
          name: `${industry.name} Automation & Growth Engineering`,
          description: industry.seoDescription,
          url: `/industries/${industry.slug}`,
          serviceType: `${industry.name} Workflow Automation & Software Engineering`,
        })}
      />

      {/* Industry Hero */}
      <section className="border-b border-[#34383F] bg-[#1C1E21] py-16 text-[#F8F9FA] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center rounded-md border border-[#34383F] bg-[#2A2D32] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#FFD60A]">
            <span>Industry Playbook — {industry.name}</span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#F8F9FA] sm:text-5xl lg:leading-[1.08]">
                {industry.heroHeadline}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#CBD2DC] sm:text-lg">
                {industry.heroSubheadline}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href="/contact?model=targeted-solution"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FFD60A] px-6 py-3.5 text-sm font-bold text-[#1C1E21] hover:bg-[#ffe142]"
                >
                  <span>Book {industry.shortName} Strategy Call</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#34383F] bg-[#2A2D32] px-6 py-3.5 text-sm font-semibold text-[#F8F9FA] hover:border-[#FFD60A]"
                >
                  <span>View Blueprint &amp; Retainer Pricing</span>
                </Link>
              </div>
            </div>

            <aside className="rounded-2xl border-2 border-[#FFD60A] bg-[#2A2D32]/90 p-6 lg:col-span-4">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#FFD60A]">
                Verified Sector Benchmark
              </div>
              <p className="mt-2 font-display text-xl font-bold text-[#F8F9FA]">
                {industry.benchmarkRoi}
              </p>
              <div className="mt-4 flex items-start gap-2 border-t border-[#34383F] pt-4 text-xs text-[#CBD2DC]">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD60A]"
                  aria-hidden="true"
                />
                <span>{industry.complianceNote}</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Pain Points (Graphite Black #1C1E21) */}
      <section className="bg-[#1C1E21] py-20 text-[#F8F9FA] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={`${industry.shortName} Diagnostic`}
            title={`Operational Bottlenecks Draining ${industry.name} Margins`}
            subtitle="We engineer targeted software and n8n automations to permanently eliminate these three failure points."
            surface="dark"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {industry.painPoints.map((pain) => (
              <article
                key={pain.title}
                className="rounded-2xl border border-[#34383F] bg-[#2A2D32]/85 p-6 shadow-sm"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#34383F] bg-[#1C1E21] text-[#FFD60A]">
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#F8F9FA]">
                  {pain.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD2DC]">
                  {pain.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tailored n8n Workflows */}
      <section className="border-t border-[#34383F] bg-[#1C1E21] py-20 text-[#F8F9FA] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Production n8n & AI Blueprints"
            title={`Automated Workflows Engineered for ${industry.shortName}`}
            subtitle="Deployed on self-hosted n8n + Python FastAPI infrastructure with zero recurring per-task SaaS bloat."
            surface="dark"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {industry.n8nWorkflows.map((wf) => (
              <article
                key={wf.name}
                className="flex flex-col justify-between rounded-2xl border border-[#34383F] bg-[#2A2D32]/85 p-6 transition-colors hover:border-[#FFD60A]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#34383F] bg-[#1C1E21] text-[#FFD60A]">
                      <Workflow className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-[#FFD60A] px-2.5 py-0.5 text-[11px] font-bold text-[#1C1E21]">
                      {wf.impact}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[#F8F9FA]">
                    {wf.name}
                  </h3>

                  <div className="mt-4 space-y-3 border-t border-[#34383F] pt-4 text-xs">
                    <div>
                      <div className="font-semibold uppercase tracking-wider text-[#B8BEC8]">
                        Trigger
                      </div>
                      <p className="mt-1 text-[#F8F9FA]">{wf.trigger}</p>
                    </div>
                    <div>
                      <div className="font-semibold uppercase tracking-wider text-[#B8BEC8]">
                        Autonomous Action
                      </div>
                      <p className="mt-1 leading-relaxed text-[#CBD2DC]">
                        {wf.action}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#34383F] pt-4">
                  <Link
                    href="/contact?model=targeted-solution"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FFD60A] hover:underline"
                  >
                    <span>Deploy This Workflow</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Recommended Solutions & Related Industries */}
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {industry.recommendedSilos.map((silo) => (
              <Link
                key={silo.href}
                href={silo.href}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-[#34383F] bg-[#2A2D32]/60 p-6 transition-all hover:border-[#FFD60A]"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FFD60A]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Recommended Solution</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#F8F9FA]">
                    {silo.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#CBD2DC]">{silo.reason}</p>
                </div>
                <ArrowRight
                  className="h-5 w-5 shrink-0 text-[#FFD60A] transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>

          <div className="mt-12 border-t border-[#34383F] pt-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B8BEC8]">
              Explore More Industry Playbooks
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {otherIndustries.map((item) => (
                <Link
                  key={item.slug}
                  href={`/industries/${item.slug}`}
                  className="rounded-lg border border-[#34383F] bg-[#2A2D32] px-3.5 py-2 text-xs font-medium text-[#F8F9FA] hover:border-[#FFD60A] hover:text-[#FFD60A]"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

