import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Commercial engagement terms, 100% IP ownership guarantees, 48-Hour Paid Tech Blueprint deductibility rules, and SLA standards for AUTOMATEA.",
  alternates: {
    canonical: "/terms-of-service",
  },
};

export default function TermsOfServicePage() {
  return (
    <section className="bg-[#1C1E21] py-16 text-[#F8F9FA] sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center rounded-md border border-[#34383F] bg-[#2A2D32] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#FFD60A]">
          Commercial &amp; IP Governance
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8F9FA] sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-[#B8BEC8]">
          Effective Date: April 1, 2026 • Drafted with ICSI Company Secretary
          Oversight
        </p>

        <div className="mt-10 space-y-8 rounded-2xl border border-[#34383F] bg-[#2A2D32]/85 p-7 text-sm leading-relaxed text-[#CBD2DC] shadow-sm sm:p-10 sm:text-base">
          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-[#F8F9FA]">
              1. Scope &amp; Master Services Agreement
            </h2>
            <p>
              Every engineering sprint, n8n workflow deployment, and Growth
              Partner Retainer is governed by a formal Statement of Work (SOW)
              and Master Services Agreement (MSA). Website pricing reflects
              standard B2B scopes; final fixed-milestone fees are confirmed in
              writing prior to work commencement.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-[#F8F9FA]">
              2. 48-Hour Paid Tech Blueprint &amp; 100% Deductibility
            </h2>
            <p>
              The Paid Tech &amp; Automation Blueprint (₹5,999 / $75) is delivered
              within 48 business hours of onboarding intake. The fee is 100%
              deductible from your first Targeted Solution SOW or Growth Partner
              Retainer invoice executed within 30 calendar days of blueprint
              delivery.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-[#F8F9FA]">
              3. Intellectual Property Ownership
            </h2>
            <p>
              Upon full milestone settlement, clients receive 100% ownership of
              bespoke application source code, database schemas, and custom n8n
              workflow JSON configurations authored exclusively for their
              engagement, excluding AUTOMATEA&apos;s pre-existing proprietary
              accelerators licensed per project terms.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-[#F8F9FA]">
              4. ROI Estimates
            </h2>
            <p>
              Interactive ROI calculator estimates provide directional financial
              and technical insights based on user-supplied assumptions and are
              finalized during a formal CA &amp; engineering discovery audit.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-[#F8F9FA]">
              5. Governing Desk &amp; Contact
            </h2>
            <p>
              Questions regarding enterprise procurement, GST/cross-border
              invoicing, or data privacy may be directed to{" "}
              <a
                href="mailto:hello@automatea.in"
                className="font-semibold text-[#FFD60A] underline"
              >
                hello@automatea.in
              </a>{" "}
              or reviewed alongside our{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-[#FFD60A] underline"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
