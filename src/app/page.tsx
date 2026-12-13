import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { TrackRecordGrid } from "@/components/home/TrackRecordGrid";
import { TwoPathsSection } from "@/components/home/TwoPathsSection";

export const metadata: Metadata = {
  title: "AUTOMATEA | Intelligent Automation, SaaS Engineering & B2B Growth",
  description:
    "Engineered by IIT Alumni. Strategized by CAs & CSs. Build high-performance Next.js software, autonomous n8n workflows, and predictable B2B acquisition.",
  alternates: {
    canonical: "/",
  },
};

// Heavy below-the-fold interactive widget: deferred via dynamic import with a
// fixed-height skeleton so the hero + SEO copy stay SSR and LCP/CLS are unaffected.
const RoiCalculator = dynamic(
  async () => {
    const mod = await import("@/components/home/RoiCalculator");
    return mod.RoiCalculator;
  },
  {
    loading: () => (
      <section
        aria-labelledby="roi-heading"
        className="bg-[#141519] py-20 text-[#F8F9FA] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div className="space-y-3">
              <div className="h-6 w-[40%] rounded-xl border border-[#34383F]/60 bg-[#2A2D32]/50" />
              <div className="h-8 w-[60%] rounded-xl border border-[#34383F]/60 bg-[#2A2D32]/50" />
              <div className="h-4 w-full rounded-xl border border-[#34383F]/60 bg-[#2A2D32]/50" />
            </div>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#34383F] bg-[#1B1D22] h-[300px] p-6 sm:p-8">
                <div className="h-4 w-full rounded-lg border border-[#34383F]/60 bg-[#2A2D32]/50 mb-6" />
                <div className="space-y-4">
                  <div className="h-4 w-[60%] rounded-lg border border-[#34383F]/60 bg-[#2A2D32]/50" />
                  <div className="h-4 w-[80%] rounded-lg border border-[#34383F]/60 bg-[#2A2D32]/50" />
                  <div className="h-4 w-full rounded-lg border border-[#34383F]/60 bg-[#2A2D32]/50" />
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div
                className="rounded-2xl border-2 border-[#FFD60A] bg-[#111215] h-[320px] p-6 sm:p-8"
              >
                <div className="h-5 w-[35%] rounded-lg border border-[#34383F]/60 bg-[#2A2D32]/50 mb-6" />
                <div className="space-y-6">
                  <div className="h-4 w-[40%] rounded-lg border border-[#34383F]/60 bg-[#2A2D32]/50" />
                  <div className="h-8 w-[70%] rounded-lg border border-[#34383F]/60 bg-[#2A2D32]/50" />
                  <div className="h-4 w-[50%] rounded-lg border border-[#34383F]/60 bg-[#2A2D32]/50" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    ),
  },
);

export default function HomePage() {
  return (
    <>
      {/* Hero — zero video, zero blocked asset requests, instant paint */}
      <section
        aria-label="AUTOMATEA Hero"
        className="relative isolate overflow-hidden border-b border-[#2E323B] bg-[#141519]"
      >
        {/* Fallback Architectural Gradient + Grid Layer */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_15%,rgba(255,214,10,0.12),transparent_55%),linear-gradient(180deg,#111215_0%,#141519_100%)]"
        />
        <div
          aria-hidden="true"
          className="bg-architectural-grid absolute inset-0 -z-20 opacity-65"
        />

        {/* Translucent Graphite Black Overlay for Text Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[#111215]/80"
        />

        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          {/* 1. Eyebrow Tagline (No decorative dot) */}
          <p className="inline-flex items-center justify-center rounded-md border border-[#2E323B] bg-[#1B1D22]/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#F8F9FA] sm:text-sm">
            Engineered by IIT Alumni. Strategized by CAs &amp; CSs.
          </p>

          {/* 2. Main H1 Headline — rendered SSR, no initial opacity/animation delay */}
          <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-[#F8F9FA] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            Scale Your Business with{" "}
            <span className="text-[#FFD60A]">
              Intelligent Automation &amp; Growth Engineering.
            </span>
          </h1>

          {/* 3. Subheadline */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#CBD2DC] sm:text-xl">
            We build high-performance software, deploy autonomous n8n workflows,
            and engineer predictable B2B acquisition.
          </p>

          {/* 4. Two CTA Buttons Centered Side-by-Side */}
          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href="/contact"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#FFD60A] px-7 py-3.5 text-base font-bold text-[#111215] shadow-lg shadow-[#FFD60A]/10 transition-all hover:bg-[#ffe142] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD60A] sm:w-auto"
            >
              <span>Book Strategy Call</span>
            </a>
            <a
              href="#two-paths"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#2E323B] bg-[#1B1D22]/85 px-7 py-3.5 text-base font-semibold text-[#F8F9FA] transition-colors hover:border-[#F8F9FA] hover:bg-[#23262E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F9FA] sm:w-auto"
            >
              <span>Explore Solutions</span>
            </a>
          </div>

          {/* 5. Three Trust Highlights Centered Beneath Buttons */}
          <div className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-[#2E323B] pt-7 text-xs font-medium text-[#CBD2DC] sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFD60A]" aria-hidden="true" />
              <span>Fractional CTO &amp; Growth Pod</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFD60A]" aria-hidden="true" />
              <span>100% Source Code &amp; n8n IP Ownership</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#FFD60A]" aria-hidden="true" />
              <span>CA-Audited ROI &amp; Unit Economics</span>
            </span>
          </div>
        </div>
      </section>

      <TrackRecordGrid />
      <TwoPathsSection />
      <RoiCalculator />
    </>
  );
}
