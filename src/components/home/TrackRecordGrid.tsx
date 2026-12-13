import { TRACK_RECORD_METRICS } from "@/data/team";
import { RevealOnScroll } from "@/components/ui/MotionPrimitives";

export function TrackRecordGrid() {
  return (
    <section
      aria-labelledby="track-record-heading"
      className="border-b border-[#2E323B] bg-[#141519] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FFD60A]">
              AUTOMATEA Collective
            </p>
            <h2
              id="track-record-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F8F9FA] sm:text-3xl"
            >
              Our Team&apos;s Verified Cumulative Track Record
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#B8BEC8]">
            Senior IIT engineers, Chartered Accountants, and Company Secretaries
            united under one agency—combining our cumulative production history
            into one accountable growth partner.
          </p>
        </div>

        <RevealOnScroll className="mt-10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRACK_RECORD_METRICS.map((metric) => (
              <div
                key={metric.id}
                className="group rounded-2xl border border-[#2E323B] bg-[#1B1D22] p-6 transition-all duration-300 hover:border-[#FFD60A]/75 hover:shadow-[0_0_28px_-10px_rgba(255,214,10,0.22)]"
              >
                <div className="font-display text-4xl font-bold tracking-tight text-[#FFD60A] tabular-nums sm:text-5xl">
                  {metric.value}
                </div>
                <h3 className="mt-3 text-base font-semibold leading-snug text-[#F8F9FA]">
                  {metric.label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#B8BEC8]">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
