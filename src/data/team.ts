export interface TrackRecordMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface FounderProfile {
  name: string;
  title: string;
  summary: string;
  linkedinUrl: string;
}

export const TRACK_RECORD_METRICS: TrackRecordMetric[] = [
  {
    id: "platforms",
    value: "200+",
    label: "Digital Platforms & Web Architectures Deployed",
    detail:
      "Cumulative production launches across Next.js corporate flagships, portals, and enterprise web ecosystems.",
  },
  {
    id: "workflows",
    value: "150+",
    label: "Enterprise Workflows & API Integrations Built",
    detail:
      "Deterministic n8n orchestrations, Python ETL bridges, and Project Hermes / Jarvis autonomous agents.",
  },
  {
    id: "saas",
    value: "10+",
    label: "Custom SaaS & Application Ecosystems Engineered",
    detail:
      "Multi-tenant commercial software platforms engineered with strict security, billing, and PostgreSQL scale.",
  },
  {
    id: "brands",
    value: "8",
    label: "Brands Scaled via End-to-End Digital Transformation",
    detail:
      "Full-funnel Growth Partner mandates unifying engineering, automation, Technical SEO, and unit economics.",
  },
];

export const FOUNDER_PROFILE: FounderProfile = {
  name: "Ansh Singh",
  title: "Founder & Director, AUTOMATEA",
  summary:
    "Leading AUTOMATEA's unified engineering, n8n workflow automation, and CA/CS-backed B2B growth systems from architecture to measurable revenue scale.",
  linkedinUrl: "https://www.linkedin.com/in/ansh-singh-253437301/",
};
