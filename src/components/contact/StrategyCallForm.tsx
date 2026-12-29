"use client";

import React, { useId, useState } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CalendarCheck,
  CheckCircle2,
  ExternalLink,
  Loader2,
  RotateCcw,
} from "lucide-react";
import { useCurrency, type CurrencyCode } from "@/context/CurrencyContext";
import { BUDGET_OPTIONS } from "@/data/pricing";
import { CurrencyToggle } from "@/components/ui/CurrencyToggle";
import { CALENDLY_URL, cn } from "@/lib/utils";
import {
  deriveModelFromBudget,
  type EngagementModel,
} from "@/lib/validation";
import { submitToWeb3Forms } from "@/lib/web3forms";

const BOTTLENECK_SUGGESTIONS = [
  "Manual data entry / spreadsheet reporting across teams",
  "Unmonitored YouTube, Instagram & LinkedIn leads not reaching CRM",
  "Slow legacy website or stalled SaaS product roadmap",
  "Low Google Maps / organic SEO & unpredictable B2B lead flow",
];

function defaultBudgetForQuery(
  currency: CurrencyCode,
  queryModelParam: string | null
): string {
  const options = BUDGET_OPTIONS[currency];
  if (queryModelParam === "paid-audit") return options[0];
  if (queryModelParam === "growth-partner") return options[3];
  return options[1];
}

// Calendly is heavy third-party embed content: defer it below the fold with
// a fixed-height skeleton so it never blocks LCP or INP.
const CalendlyEmbed = dynamic<{ src: string }>(
  async () => {
    const mod = await import("@/components/embed/CalendlyEmbed");
    return mod.CalendlyEmbed;
  },
  {
    loading: () => (
      <div className="mt-6 overflow-hidden rounded-2xl border border-[#34383F] bg-[#2A2D32] h-[580px] flex items-center justify-center text-xs text-[#CBD2DC]">
        Loading booking calendar…
      </div>
    ),
    ssr: false,
  },
);

export function StrategyCallForm() {
  const searchParams = useSearchParams();
  const { currency } = useCurrency();

  const nameId = useId();
  const emailId = useId();
  const companyId = useId();
  const bottleneckId = useId();

  const queryModelParam = searchParams.get("model");
  const budgetChoices = BUDGET_OPTIONS[currency];
  const [budgetSelection, setBudgetSelection] = useState<{
    queryParam: string | null;
    byCurrency: Partial<Record<CurrencyCode, string>>;
  }>({
    queryParam: queryModelParam,
    byCurrency: {},
  });

  const activeByCurrency =
    budgetSelection.queryParam === queryModelParam
      ? budgetSelection.byCurrency
      : {};

  const selectedCurrencyBudget = activeByCurrency[currency];
  const budget =
    selectedCurrencyBudget && budgetChoices.includes(selectedCurrencyBudget)
      ? selectedCurrencyBudget
      : defaultBudgetForQuery(currency, queryModelParam);

  const inferredModel = deriveModelFromBudget(budget);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [bottleneck, setBottleneck] = useState("");
  // "idle" | "sending" | "success" | "error"
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedLead, setSubmittedLead] = useState<{
    name: string;
    email: string;
    company: string;
    model: EngagementModel;
    budget: string;
  } | null>(null);

  const calendlyWithPrefill = `${CALENDLY_URL}?name=${encodeURIComponent(
    name.trim()
  )}&email=${encodeURIComponent(email.trim())}`;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);

    if (
      !name.trim() ||
      !email.trim() ||
      !company.trim() ||
      bottleneck.trim().length < 5
    ) {
      setErrorMessage(
        "Please complete your name, work email, company, and primary operational bottleneck."
      );
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setErrorMessage(
        "Form service is not configured. Please email hello@automatea.in directly instead."
      );
      setStatus("error");
      return;
    }

    setStatus("sending");

    try {
      const result = await submitToWeb3Forms({
        accessKey,
        subject: `New Strategy Call Inquiry — ${company.trim()}`,
        fields: {
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          bottleneck: bottleneck.trim(),
          model: inferredModel,
          budget,
          currency,
        },
      });

      if (!result.ok) {
        throw new Error(result.error ?? "Submission was rejected.");
      }

      setSubmittedLead({
        name: name.trim(),
        email: email.trim(),
        company: company.trim(),
        model: inferredModel,
        budget,
      });
      setName("");
      setEmail("");
      setCompany("");
      setBottleneck("");
      setStatus("success");
    } catch {
      setErrorMessage(
        "Unable to send your qualification brief right now. Please retry or email hello@automatea.in directly."
      );
      setStatus("error");
    }
  }

  if (status === "success" && submittedLead) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border-2 border-[#FFD60A] bg-[#1C1E21] p-6 text-[#F8F9FA] shadow-2xl sm:p-8"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#34383F] pb-5">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFD60A] text-[#1C1E21]">
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-xl font-bold text-[#F8F9FA] sm:text-2xl">
                Qualification Brief Sent
              </h2>
              <p className="mt-1 text-xs text-[#CBD2DC] sm:text-sm">
                Brief sent for{" "}
                <strong className="text-[#FFD60A]">{submittedLead.company}</strong>{" "}
                ({submittedLead.budget}).
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#34383F] bg-[#2A2D32] px-3 py-1.5 text-xs font-semibold text-[#F8F9FA] hover:border-[#FFD60A] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Send Another Inquiry</span>
          </button>
        </div>

        {/* Embedded Calendly Booking Widget (lazy third-party embed) */}
        <CalendlyEmbed src={calendlyWithPrefill} />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#B8BEC8]">
          <span>
            Calendar embed blocked by corporate firewall or ad-blocker?
          </span>
          <a
            href={calendlyWithPrefill}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-[#FFD60A] hover:underline"
          >
            <span>Open Calendly in New Tab</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#34383F] bg-[#2A2D32]/90 p-6 text-[#F8F9FA] shadow-2xl sm:p-8"
    >
      {/* Honeypot — must stay empty; Web3Forms rejects submissions that fill it. */}
      <input
        type="text"
        name="botcheck"
        defaultValue=""
        autoComplete="off"
        tabIndex={-1}
        aria-hidden="true"
        style={{ display: "none" }}
      />

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#34383F] pb-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#FFD60A]">
            Quick Strategy Call Qualifier
          </span>
          <h2 className="mt-1 font-display text-xl font-bold text-[#F8F9FA] sm:text-2xl">
            Tell Us Where You Want Leverage
          </h2>
        </div>
        <CurrencyToggle variant="dark" size="sm" />
      </div>

      <div className="mt-6 space-y-5">
        {/* Identity Row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor={nameId}
              className="block text-xs font-semibold uppercase tracking-wider text-[#CBD2DC]"
            >
              Name *
            </label>
            <input
              id={nameId}
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Vikram Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#34383F] bg-[#1C1E21] px-4 py-3 text-sm text-[#F8F9FA] placeholder-[#8E96A4] focus:border-[#FFD60A] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor={emailId}
              className="block text-xs font-semibold uppercase tracking-wider text-[#CBD2DC]"
            >
              Work Email *
            </label>
            <input
              id={emailId}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              placeholder="vikram@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#34383F] bg-[#1C1E21] px-4 py-3 text-sm text-[#F8F9FA] placeholder-[#8E96A4] focus:border-[#FFD60A] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor={companyId}
            className="block text-xs font-semibold uppercase tracking-wider text-[#CBD2DC]"
          >
            Company *
          </label>
          <input
            id={companyId}
            name="company"
            type="text"
            autoComplete="organization"
            required
            placeholder="Acme Logistics Pvt Ltd"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#34383F] bg-[#1C1E21] px-4 py-3 text-sm text-[#F8F9FA] placeholder-[#8E96A4] focus:border-[#FFD60A] focus:outline-none"
          />
        </div>

        {/* Primary Bottleneck */}
        <div>
          <label
            htmlFor={bottleneckId}
            className="block text-sm font-bold text-[#F8F9FA]"
          >
            Primary Bottleneck *
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            {BOTTLENECK_SUGGESTIONS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setBottleneck(preset)}
                className={cn(
                  "rounded-lg border px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer",
                  bottleneck === preset
                    ? "border-[#FFD60A] bg-[#FFD60A]/15 text-[#FFD60A]"
                    : "border-[#34383F] bg-[#1C1E21] text-[#CBD2DC] hover:border-[#F8F9FA]/50"
                )}
              >
                {preset}
              </button>
            ))}
          </div>
          <input
            id={bottleneckId}
            name="bottleneck"
            type="text"
            required
            placeholder="Select a preset above or describe your primary bottleneck..."
            value={bottleneck}
            onChange={(e) => setBottleneck(e.target.value)}
            className="mt-2.5 w-full rounded-xl border border-[#34383F] bg-[#1C1E21] px-4 py-3 text-sm text-[#F8F9FA] placeholder-[#8E96A4] focus:border-[#FFD60A] focus:outline-none"
          />
        </div>

        {/* Budget Range Synced with USD / INR */}
        <fieldset>
          <legend className="text-sm font-bold text-[#F8F9FA]">
            Budget Range ({currency}) *
          </legend>
          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {budgetChoices.map((option) => {
              const selected = budget === option;
              return (
                <label
                  key={option}
                  className={cn(
                    "flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-3 text-xs font-semibold transition-all",
                    selected
                      ? "border-[#FFD60A] bg-[#FFD60A]/15 text-[#FFD60A]"
                      : "border-[#34383F] bg-[#1C1E21] text-[#CBD2DC] hover:border-[#F8F9FA]/40"
                  )}
                >
                  <input
                    type="radio"
                    name="budget"
                    value={option}
                    checked={selected}
                    onChange={() =>
                      setBudgetSelection({
                        queryParam: queryModelParam,
                        byCurrency: {
                          ...activeByCurrency,
                          [currency]: option,
                        },
                      })
                    }
                    className="sr-only"
                  />
                  <CheckCircle2
                    className={cn(
                      "h-4 w-4 shrink-0",
                      selected ? "text-[#FFD60A]" : "text-[#34383F]"
                    )}
                    aria-hidden="true"
                  />
                  <span>{option}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {status === "error" && errorMessage && (
          <div
            role="alert"
            aria-live="polite"
            className="flex items-start gap-2 rounded-xl border border-red-400/40 bg-red-950/50 p-3.5 text-xs text-red-200"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-red-300"
              aria-hidden="true"
            />
            <span>{errorMessage}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={status === "sending"}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FFD60A] px-6 py-4 text-sm font-bold text-[#1C1E21] shadow-lg transition-all hover:bg-[#ffe142] disabled:cursor-not-allowed disabled:opacity-75 cursor-pointer sm:text-base"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Brief &amp; Unlocking Calendar...</span>
            </>
          ) : (
            <>
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>Unlock Calendar &amp; Book Strategy Call</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
