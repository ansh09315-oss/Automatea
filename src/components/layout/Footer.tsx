import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { ALL_DISCRETE_SERVICES, SERVICE_SILOS } from "@/data/services";
import { INDUSTRIES } from "@/data/industries";

const CURRENT_YEAR = 2026;

export function Footer() {
  return (
    <footer className="border-t border-[#2E323B] bg-[#111215] text-[#F8F9FA]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Top Multi-Column Footer */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4 lg:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center text-lg font-bold tracking-[0.14em] text-[#F8F9FA] transition-colors hover:text-[#FFD60A]"
            >
              <span className="font-display">AUTOMATEA</span>
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-[#B8BEC8]">
              Engineered by IIT Alumni. Strategized by CAs &amp; CSs. We operate
              as your outsourced Fractional CTO &amp; Growth Engineering partner—building
              production software, deterministic n8n workflows, and compounding
              B2B acquisition engines.
            </p>
            <div className="inline-flex items-center gap-2 rounded-md border border-[#2E323B] bg-[#1B1D22] px-3.5 py-1.5 text-xs text-[#F8F9FA]">
              <ShieldCheck
                className="h-4 w-4 text-[#FFD60A]"
                aria-hidden="true"
              />
              <span>Verified Cumulative Collective Track Record</span>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#FFD60A]">
              Core Architecture
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B8BEC8]">
              {SERVICE_SILOS.map((silo) => (
                <li key={silo.slug}>
                  <Link
                    href={silo.href}
                    className="transition-colors hover:text-[#F8F9FA]"
                  >
                    {silo.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/growth-partner"
                  className="font-medium text-[#F8F9FA] transition-colors hover:text-[#FFD60A]"
                >
                  The AUTOMATEA Ecosystem (Retainer)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#FFD60A]">
              Agency &amp; Governance
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B8BEC8]">
              <li>
                <Link href="/work" className="hover:text-[#F8F9FA]">
                  Case Studies (Work)
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[#F8F9FA]">
                  Hybrid Pricing &amp; Blueprint Audit
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#F8F9FA]">
                  Collective Leadership (IIT / CA / CS)
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F8F9FA]">
                  Book Strategy Call
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#F8F9FA]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="hover:text-[#F8F9FA]">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Dedicated Plain-Text SEO Link Directory (12 Services + 10 Industries) */}
        <div className="mt-12 rounded-2xl border border-[#2E323B] bg-[#181A20] p-6 sm:p-7">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[#F8F9FA]">
            All Services &amp; Industries
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#B8BEC8]">
                Discrete Capabilities ({ALL_DISCRETE_SERVICES.length})
              </p>
              <ul className="grid grid-cols-1 gap-x-4 gap-y-2 text-xs text-[#CBD2DC] sm:grid-cols-2">
                {ALL_DISCRETE_SERVICES.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={service.href}
                      className="underline-offset-4 hover:text-[#FFD60A] hover:underline"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#B8BEC8]">
                Industry Automation Playbooks ({INDUSTRIES.length})
              </p>
              <ul className="grid grid-cols-1 gap-x-4 gap-y-2 text-xs text-[#CBD2DC] sm:grid-cols-2">
                {INDUSTRIES.map((industry) => (
                  <li key={industry.slug}>
                    <Link
                      href={`/industries/${industry.slug}`}
                      className="underline-offset-4 hover:text-[#FFD60A] hover:underline"
                    >
                      {industry.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#34383F] pt-6 text-xs text-[#B8BEC8] sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} AUTOMATEA Collective. Engineered by IIT Alumni.
            Strategized by CAs &amp; CSs.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="mailto:hello@automatea.in"
              className="hover:text-[#FFD60A]"
            >
              hello@automatea.in
            </a>
            <Link href="/privacy-policy" className="hover:text-[#F8F9FA]">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-[#F8F9FA]">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

