"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, Clock, TrendingDown } from "lucide-react";
import { useCurrency, type CurrencyCode } from "@/context/CurrencyContext";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CurrencyToggle } from "@/components/ui/CurrencyToggle";

const SLIDER_CONFIG = {
  USD: { min: 10, max: 100, step: 5, defaultCost: 35 },
  INR: { min: 300, max: 4000, step: 100, defaultCost: 1200 },
} as const;

export function RoiCalculator() {
  const { currency, formatNumber } = useCurrency();
  const employeesId = useId();
  const hoursId = useId();
  const costId = useId();

  const [employees, setEmployees] = useState(8);
  const [hoursPerWeek, setHoursPerWeek] = useState(12);
  const [hourlyCosts, setHourlyCosts] = useState<Record<CurrencyCode, number>>({
    USD: SLIDER_CONFIG.USD.defaultCost,
    INR: SLIDER_CONFIG.INR.defaultCost,
  });

  const activeCostConfig = SLIDER_CONFIG[currency];
  const clampedCost = Math.min(
    activeCostConfig.max,
    Math.max(activeCostConfig.min, hourlyCosts[currency])
  );

  // Isolated slider math — memoized so drag gestures never block INP.
  const annualCapitalLost = useMemo(
    () => employees * hoursPerWeek * clampedCost * 52,
    [employees, hoursPerWeek, clampedCost]
  );
  const annualSavings = useMemo(
    () => Math.round(annualCapitalLost * 0.7),
    [annualCapitalLost]
  );
  const weeklyHoursReclaimed = useMemo(
    () => Math.round(employees * hoursPerWeek * 0.7),
    [employees, hoursPerWeek]
  );

  return (
    <section
      id="roi-calculator"
      aria-labelledby="roi-heading"
      className="bg-[#141519] py-20 text-[#F8F9FA] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Interactive Automation ROI Calculator"
            titleId="roi-heading"
            title="Quantify What Manual Operations Cost Your P&L Every Year."
            subtitle="Slide your team metrics below. Our CA-verified efficiency benchmark models conservative 70% automation recovery across n8n workflows and custom tooling."
            surface="dark"
          />
          <div className="shrink-0">
            <CurrencyToggle variant="dark" size="md" />
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: 3 Interactive Sliders */}
          <div className="flex flex-col justify-between space-y-7 rounded-2xl border border-[#2E323B] bg-[#1B1D22] p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-7">
              {/* Slider 1 */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor={employeesId}
                    className="text-sm font-semibold text-[#F8F9FA] sm:text-base"
                  >
                    Employees doing manual tasks
                  </label>
                  <span className="rounded-lg border border-[#2E323B] bg-[#111215] px-3 py-1 font-mono text-sm font-bold text-[#FFD60A] tabular-nums">
                    {employees} {employees === 1 ? "person" : "people"}
                  </span>
                </div>
                <div className="py-2 mt-1.5">
                  <input
                    id={employeesId}
                    type="range"
                    min={1}
                    max={50}
                    step={1}
                    value={employees}
                    onChange={(e) => setEmployees(Number(e.target.value))}
                    className="automatea-slider"
                  />
                </div>
                <div className="flex justify-between font-mono text-xs text-[#B8BEC8]">
                  <span>1</span>
                  <span>25</span>
                  <span>50</span>
                </div>
              </div>

              {/* Slider 2 */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor={hoursId}
                    className="text-sm font-semibold text-[#F8F9FA] sm:text-base"
                  >
                    Hours wasted per employee / week
                  </label>
                  <span className="rounded-lg border border-[#2E323B] bg-[#111215] px-3 py-1 font-mono text-sm font-bold text-[#FFD60A] tabular-nums">
                    {hoursPerWeek} hrs/wk
                  </span>
                </div>
                <div className="py-2 mt-1.5">
                  <input
                    id={hoursId}
                    type="range"
                    min={2}
                    max={40}
                    step={1}
                    value={hoursPerWeek}
                    onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                    className="automatea-slider"
                  />
                </div>
                <div className="flex justify-between font-mono text-xs text-[#B8BEC8]">
                  <span>2 hrs</span>
                  <span>20 hrs</span>
                  <span>40 hrs</span>
                </div>
              </div>

              {/* Slider 3 */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor={costId}
                    className="text-sm font-semibold text-[#F8F9FA] sm:text-base"
                  >
                    Average hourly cost ({currency})
                  </label>
                  <span className="rounded-lg border border-[#2E323B] bg-[#111215] px-3 py-1 font-mono text-sm font-bold text-[#FFD60A] tabular-nums">
                    {formatNumber(clampedCost)}/hr
                  </span>
                </div>
                <div className="py-2 mt-1.5">
                  <input
                    id={costId}
                    type="range"
                    min={activeCostConfig.min}
                    max={activeCostConfig.max}
                    step={activeCostConfig.step}
                    value={clampedCost}
                    onChange={(e) => {
                      const nextVal = Number(e.target.value);
                      setHourlyCosts((prev) => ({
                        ...prev,
                        [currency]: nextVal,
                      }));
                    }}
                    className="automatea-slider"
                  />
                </div>
                <div className="flex justify-between font-mono text-xs text-[#B8BEC8]">
                  <span>{formatNumber(activeCostConfig.min)}/hr</span>
                  <span>
                    {formatNumber(
                      Math.round(
                        (activeCostConfig.min + activeCostConfig.max) / 2
                      )
                    )}
                    /hr
                  </span>
                  <span>{formatNumber(activeCostConfig.max)}/hr</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[#2E323B] bg-[#111215] p-4 text-xs text-[#CBD2DC]">
              <Clock
                className="h-4 w-4 shrink-0 text-[#FFD60A]"
                aria-hidden="true"
              />
              <span>
                Formula:{" "}
                <code className="font-mono text-[#F8F9FA]">
                  {employees} &times; {hoursPerWeek} hrs &times;{" "}
                  {formatNumber(clampedCost)} &times; 52 weeks
                </code>{" "}
                with conservative 70% automated recovery.
              </span>
            </div>
          </div>

          {/* Right: Live Output Card (Graphite Black with Sunshine Yellow Border) */}
          <div className="flex flex-col justify-between rounded-2xl border-2 border-[#FFD60A] bg-[#111215] p-6 shadow-[0_0_40px_-12px_rgba(255,214,10,0.28)] sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#2E323B] pb-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#FFD60A]">
                  <Calculator className="h-4 w-4" aria-hidden="true" />
                  Live ROI Projection
                </span>
                <span className="rounded-md border border-[#2E323B] bg-[#1B1D22] px-2.5 py-0.5 text-[11px] font-semibold text-[#F8F9FA]">
                  52-Week Model
                </span>
              </div>

              {/* Capital Lost */}
              <div className="rounded-xl border border-[#2E323B] bg-[#1B1D22] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B8BEC8]">
                  <TrendingDown
                    className="h-4 w-4 text-[#FFD60A]"
                    aria-hidden="true"
                  />
                  <span>Annual Capital Lost to Manual Work</span>
                </div>
                <div
                  data-testid="roi-capital-lost"
                  className="mt-2 font-display text-3xl font-bold text-[#F8F9FA] tabular-nums sm:text-4xl"
                >
                  {formatNumber(annualCapitalLost)}
                </div>
              </div>

              {/* Estimated Savings */}
              <div className="rounded-xl border border-[#FFD60A]/60 bg-[#FFD60A]/10 p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#FFD60A]">
                  Estimated Annual Savings with AUTOMATEA (70% Efficiency Gain)
                </div>
                <div
                  data-testid="roi-annual-savings"
                  className="mt-2 font-display text-4xl font-bold text-[#FFD60A] tabular-nums sm:text-5xl"
                >
                  {formatNumber(annualSavings)}
                </div>
                <p className="mt-2 text-xs text-[#CBD2DC]">
                  Equivalent to{" "}
                  <strong className="text-[#F8F9FA] tabular-nums">
                    {weeklyHoursReclaimed} hours/week
                  </strong>{" "}
                  of high-value executive &amp; operator bandwidth reclaimed.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="/contact?model=targeted-solution"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#FFD60A] px-5 py-4 text-center text-sm font-bold text-[#111215] shadow-lg transition-all hover:bg-[#ffe142] sm:text-base"
              >
                <span>Claim This Savings — Book Strategy Call</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
