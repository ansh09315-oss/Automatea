import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How AUTOMATEA Collective collects, secures, and processes client and inquiry data across software engineering, n8n audits, and strategy calls.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[#1C1E21] py-16 text-[#F8F9FA] sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center rounded-md border border-[#34383F] bg-[#2A2D32] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#FFD60A]">
          Compliance &amp; Data Governance
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8F9FA] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-[#B8BEC8]">
          Effective Date: April 1, 2026 • Governed by AUTOMATEA Collective CS
          &amp; Compliance Desk
        </p>

        <div className="mt-10 space-y-8 rounded-2xl border border-[#34383F] bg-[#2A2D32]/85 p-7 text-sm leading-relaxed text-[#CBD2DC] shadow-sm sm:p-10 sm:text-base">
          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-[#F8F9FA]">
              1. Information We Collect
            </h2>
            <p>
              When you submit our Strategy Call Qualifier or enter an advisory
              mandate with AUTOMATEA, we collect business contact details you
              explicitly submit (such as your name, work email, organization
              name, operational bottleneck description, and selected budget
              range).
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-[#F8F9FA]">
              2. How We Process &amp; Automate Your Data
            </h2>
            <p>
              Qualification payloads are routed securely through our encrypted
              mail and internal webhook infrastructure strictly to prepare for
              your Strategy Call or deliver contracted engineering services. We
              never sell, broker, or rent client data to third-party lead
              aggregators.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-[#F8F9FA]">
              3. Client Infrastructure &amp; Confidentiality
            </h2>
            <p>
              For active engineering and workflow automation engagements, code
              repositories, API credentials, and database backups reside inside
              client-controlled cloud VPCs and secret managers governed by
              mutual NDAs and CS-reviewed Data Processing Agreements.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-[#F8F9FA]">
              4. Browser Storage &amp; Preferences
            </h2>
            <p>
              We store your selected billing display currency (USD or INR) in
              local browser storage (`localStorage`) solely to preserve your
              pricing view across page navigations.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-xl font-bold text-[#F8F9FA]">
              5. Data Deletion &amp; Inquiries
            </h2>
            <p>
              You may request access, export, or deletion of your inquiry
              records at any time by writing to{" "}
              <a
                href="mailto:hello@automatea.in"
                className="font-semibold text-[#FFD60A] underline"
              >
                hello@automatea.in
              </a>
              . Review our{" "}
              <Link
                href="/terms-of-service"
                className="font-semibold text-[#FFD60A] underline"
              >
                Terms of Service
              </Link>{" "}
              for commercial engagement terms.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
