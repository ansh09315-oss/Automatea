import { Suspense } from "react";
import type { Metadata } from "next";
import {
  Award,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { StrategyCallForm } from "@/components/contact/StrategyCallForm";

export const metadata: Metadata = {
  title: "Book a Strategy Call — Qualifier & Calendar",
  description:
    "Share your primary operational bottleneck and budget range to schedule a 30-minute Strategy Call with AUTOMATEA.",
  alternates: {
    canonical: "/contact",
  },
};

const CALL_OUTCOMES = [
  "Live architectural teardown of your current software, n8n workflow, or SEO bottlenecks",
  "Conservative 12-month ROI & manual-hours savings estimate audited by our CA team",
  "Clear recommendation: 48-Hour Paid Tech Blueprint, Targeted Sprint, or Growth Partner pod",
  "Zero hard-sell tactics — direct principal-to-founder technical clarity",
];

function FormSkeleton() {
  return (
    <div className="rounded-3xl border border-[#34383F] bg-[#2A2D32]/90 p-8 text-[#CBD2DC]">
      Loading strategy call qualifier...
    </div>
  );
}

export default function ContactPage() {
  return (
    <section className="bg-[#1C1E21] py-16 text-[#F8F9FA] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Value Reminder + Direct Contact + Trust Badges */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <div className="inline-flex items-center rounded-md border border-[#34383F] bg-[#2A2D32] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#FFD60A]">
                <span>30-Minute Executive Session</span>
              </div>
              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8F9FA] sm:text-4xl">
                Book Your Strategy Call with Our Engineering &amp; Strategy
                Partners.
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#CBD2DC] sm:text-base">
                Share your bottleneck and target budget on the right to send
                your brief directly to our team and immediately unlock our live
                booking calendar.
              </p>
            </div>

            <div className="rounded-2xl border border-[#34383F] bg-[#2A2D32]/75 p-6">
              <h2 className="font-display text-lg font-bold text-[#F8F9FA]">
                What You Leave the Call With
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[#CBD2DC]">
                {CALL_OUTCOMES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD60A]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Contact Details */}
            <div className="space-y-3 rounded-2xl border border-[#34383F] bg-[#2A2D32]/50 p-6 text-sm">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#FFD60A]">
                Direct Collective Desk
              </h2>
              <div className="flex items-center gap-3 text-[#F8F9FA]">
                <Mail className="h-4 w-4 text-[#FFD60A]" aria-hidden="true" />
                <a
                  href="mailto:hello@automatea.in"
                  className="font-medium hover:text-[#FFD60A]"
                >
                  hello@automatea.in
                </a>
              </div>
              <div className="flex items-center gap-3 text-[#CBD2DC]">
                <MapPin className="h-4 w-4 text-[#FFD60A]" aria-hidden="true" />
                <span>Bengaluru • Mumbai • Global Remote (US / EU / UAE)</span>
              </div>
              <div className="flex items-center gap-3 text-[#CBD2DC]">
                <Clock className="h-4 w-4 text-[#FFD60A]" aria-hidden="true" />
                <span>Response SLA: Under 4 business hours</span>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-3 text-xs font-semibold">
              <div className="flex items-center gap-2 rounded-xl border border-[#34383F] bg-[#2A2D32] p-3 text-[#F8F9FA]">
                <Award
                  className="h-4 w-4 shrink-0 text-[#FFD60A]"
                  aria-hidden="true"
                />
                <span>IIT Alumni Engineering</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-[#34383F] bg-[#2A2D32] p-3 text-[#F8F9FA]">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-[#FFD60A]"
                  aria-hidden="true"
                />
                <span>CA &amp; CS Governance</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3-Question Qualifying Form + Calendly */}
          <div className="lg:col-span-7">
            <Suspense fallback={<FormSkeleton />}>
              <StrategyCallForm />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}

