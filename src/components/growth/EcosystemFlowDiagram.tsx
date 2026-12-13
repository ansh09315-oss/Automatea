"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Database,
  Globe,
  Search,
  TrendingUp,
} from "lucide-react";

const FLOW_STAGES = [
  {
    id: "seo-maps",
    title: "SEO & Maps",
    subtitle: "High-Intent Demand Capture",
    detail:
      "Programmatic landing pages, Technical SEO, and Top-3 Google Maps capture active B2B buyer searches.",
    icon: Search,
  },
  {
    id: "web-app",
    title: "High-Speed Web App",
    subtitle: "Sub-Second Conversion Layer",
    detail:
      "Next.js SSR web architecture and interactive calculators convert traffic without bounce or CLS loss.",
    icon: Globe,
  },
  {
    id: "hermes-n8n",
    title: "Project Hermes / n8n",
    subtitle: "Autonomous AI Routing",
    detail:
      "Captures web, YouTube, Instagram, and LinkedIn leads automatically—enriching and scoring within 60 seconds.",
    icon: Bot,
  },
  {
    id: "crm-leadgen",
    title: "CRM & Lead Gen",
    subtitle: "Pipeline & Outbound Engine",
    detail:
      "Bi-directional HubSpot/Salesforce syncs paired with targeted outbound sequences book strategy calls nonstop.",
    icon: Database,
  },
  {
    id: "revenue-scale",
    title: "Revenue Scale",
    subtitle: "CA-Guided Unit Economics",
    detail:
      "Project Jarvis reports live CAC, LTV, and operational margin weekly so growth compounds profitably.",
    icon: TrendingUp,
  },
];

export function EcosystemFlowDiagram() {
  return (
    <div
      aria-label="The AUTOMATEA Ecosystem Flow Diagram"
      className="relative rounded-3xl border border-[#34383F] bg-[#2A2D32]/65 p-6 sm:p-8"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#34383F] pb-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#FFD60A]">
          Closed-Loop Revenue Architecture
        </span>
        <span className="font-mono text-xs text-[#CBD2DC]">
          5 Synchronized Stages — Unified Execution
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
        {FLOW_STAGES.map((stage, idx) => {
          const Icon = stage.icon;
          const isLast = idx === FLOW_STAGES.length - 1;
          return (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative flex flex-col justify-between rounded-2xl border border-[#34383F] bg-[#1C1E21] p-5 transition-colors hover:border-[#FFD60A]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#34383F] bg-[#2A2D32] text-[#FFD60A]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-[#F8F9FA]">
                  {stage.title}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[#FFD60A]">
                  {stage.subtitle}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#CBD2DC]">
                  {stage.detail}
                </p>
              </div>

              {!isLast && (
                <div
                  aria-hidden="true"
                  className="mt-4 hidden items-center justify-end text-[#FFD60A] lg:flex"
                >
                  <ArrowRight className="h-4 w-4" />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
