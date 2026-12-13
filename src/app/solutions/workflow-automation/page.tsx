import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, CheckCircle2, Cpu } from "lucide-react";
import {
  PROPRIETARY_AI_AGENTS,
  getSiloBySlug,
} from "@/data/services";
import { SiloPageTemplate } from "@/components/solutions/SiloPageTemplate";
import { SectionHeading } from "@/components/ui/SectionHeading";

const silo = getSiloBySlug("workflow-automation");

export const metadata: Metadata = {
  title: silo.seoTitle,
  description: silo.seoDescription,
  alternates: {
    canonical: silo.href,
  },
};

export default function WorkflowAutomationPage() {
  return (
    <SiloPageTemplate silo={silo}>
      {/* Dedicated Section: Our Proprietary AI Infrastructure */}
      <section
        aria-labelledby="ai-infrastructure-heading"
        className="border-t border-[#34383F] bg-[#1C1E21] py-20 text-[#F8F9FA] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Proprietary AI Infrastructure"
            titleId="ai-infrastructure-heading"
            title="Meet Project Hermes & Project Jarvis — Built In-House by IIT Engineers."
            subtitle="Beyond bespoke n8n workflows, clients gain access to our hardened proprietary AI agent blueprints engineered for autonomous social lead capture and internal executive intelligence."
            surface="dark"
          />

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {PROPRIETARY_AI_AGENTS.map((agent, index) => (
              <article
                key={agent.codename}
                className="flex flex-col justify-between rounded-2xl border-2 border-[#FFD60A]/80 bg-[#2A2D32]/85 p-7 shadow-[0_0_36px_-12px_rgba(255,214,10,0.22)] sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#FFD60A] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1C1E21]">
                      {index === 0 ? (
                        <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {agent.codename}
                    </span>
                    <span className="font-mono text-xs text-[#CBD2DC]">
                      Proprietary Agent
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold text-[#F8F9FA]">
                    {agent.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#FFD60A]">
                    {agent.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#CBD2DC] sm:text-base">
                    {agent.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {agent.channels.map((channel) => (
                      <span
                        key={channel}
                        className="rounded-lg border border-[#34383F] bg-[#1C1E21] px-2.5 py-1 font-mono text-xs text-[#F8F9FA]"
                      >
                        {channel}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-[#34383F] pt-5 text-sm text-[#F8F9FA]">
                    {agent.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD60A]"
                          aria-hidden="true"
                        />
                        <span className="text-[#CBD2DC]">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <Link
                    href="/contact?model=targeted-solution"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FFD60A] px-5 py-3 text-sm font-bold text-[#1C1E21] transition-all hover:bg-[#ffe142]"
                  >
                    <span>Deploy {agent.codename} in Your Stack</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiloPageTemplate>
  );
}

