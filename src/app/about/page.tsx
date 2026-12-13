import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FOUNDER_PROFILE, TRACK_RECORD_METRICS } from "@/data/team";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "About AUTOMATEA — Founder & Collective Track Record",
  description:
    "Led by Founder & Director Ansh Singh — combining 200+ digital platform deployments, 150+ enterprise workflows, and CA/CS-aligned growth execution.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Collective Narrative */}
      <section className="border-b border-[#34383F] bg-[#1C1E21] py-16 text-[#F8F9FA] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="The AUTOMATEA Collective"
            title="Engineered by IIT Alumni. Strategized by Chartered Accountants & Company Secretaries."
            subtitle="Most agencies fail B2B founders in one of two ways: engineers ship code disconnected from unit economics, or business consultants draw decks nobody can automate. AUTOMATEA unites both disciplines under one roof."
            surface="dark"
          />

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 rounded-2xl border border-[#34383F] bg-[#2A2D32]/75 p-7 text-sm leading-relaxed text-[#CBD2DC] sm:text-base lg:col-span-7">
              <h2 className="font-display text-xl font-bold text-[#F8F9FA]">
                Cumulative Verified Track Record — One Accountable Agency
              </h2>
              <p>
                AUTOMATEA was formed as a specialized collective uniting senior{" "}
                <strong className="text-[#F8F9FA]">IIT Alumni</strong> systems
                architects alongside practicing{" "}
                <strong className="text-[#F8F9FA]">
                  Chartered Accountants (CAs)
                </strong>{" "}
                and{" "}
                <strong className="text-[#F8F9FA]">
                  Company Secretaries (CSs)
                </strong>
                . Rather than building an agency on junior generalists, our core
                builders merged their production track records into one
                full-stack engineering and growth firm.
              </p>
              <p>
                Every metric displayed on our platform—200+ digital platforms,
                150+ enterprise n8n &amp; API workflows, 10+ full-stack SaaS
                ecosystems, and 8 full-transformation growth brands—represents
                verified cumulative deliveries executed by the collective.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              {TRACK_RECORD_METRICS.map((metric) => (
                <div
                  key={metric.id}
                  className="rounded-2xl border border-[#34383F] bg-[#2A2D32] p-5"
                >
                  <div className="font-display text-3xl font-bold text-[#FFD60A] tabular-nums">
                    {metric.value}
                  </div>
                  <p className="mt-2 text-xs font-semibold leading-snug text-[#F8F9FA]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About the Founder — Compact Slim Horizontal Card */}
      <section
        aria-labelledby="about-founder-heading"
        className="bg-[#1C1E21] py-14 text-[#F8F9FA] sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#34383F] border-l-4 border-l-[#FFD60A] bg-[#2A2D32]/90 px-6 py-5 shadow-lg sm:flex-row sm:items-center sm:px-8">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#FFD60A]">
                About the Founder
              </span>
              <h2
                id="about-founder-heading"
                className="font-display text-xl font-bold text-[#F8F9FA] sm:text-2xl"
              >
                {FOUNDER_PROFILE.name}
              </h2>
              <p className="text-sm font-medium text-[#CBD2DC]">
                {FOUNDER_PROFILE.title}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={FOUNDER_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Verify Ansh Singh on LinkedIn"
                className="inline-flex items-center gap-2 rounded-lg border border-[#34383F] bg-[#1C1E21] px-4 py-2.5 text-xs font-semibold text-[#F8F9FA] transition-colors hover:border-[#FFD60A] hover:text-[#FFD60A]"
              >
                <span>Verify on LinkedIn</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0"
                >
                  <path d="M19 0h-14C9.5 0 8 1.5 8 7v6h2V7h1v4h2V7h1v4h2V7c0-2.2-1.5-3.7-3.7-3.7zm-6.5 14.5v-4.308c0-1.192 0-2.298-1.1-2.298s-1.1 1.106-1.1 2.298v4.308zm3-8.308c0 1.81 0 3.436-2.1 3.436s-2.1-1.626-2.1-3.436v-4.308h2v4.308zM8 7v4h2V7h1v4h2V7c0-2.2-1.5-3.7-3.7-3.7z" />
                </svg>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#FFD60A] px-5 py-2.5 text-xs font-bold text-[#1C1E21] transition-colors hover:bg-[#ffe142]"
              >
                <span>Book Strategy Call</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
