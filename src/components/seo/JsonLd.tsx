import { SITE_URL } from "@/lib/utils";

interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AUTOMATEA",
    url: SITE_URL,
    slogan: "Engineered by IIT Alumni. Strategized by CAs & CSs.",
    description:
      "High-ticket B2B Automation, Custom Software Engineering, and Growth Partner agency formed by senior IIT alumni engineers, Chartered Accountants, and Company Secretaries.",
    email: "hello@automatea.in",
    sameAs: ["https://www.linkedin.com/company/automatea"],
    knowsAbout: [
      "Next.js Software Engineering",
      "Full-Stack SaaS Development",
      "n8n Workflow Automation",
      "Python FastAPI Integrations",
      "Technical SEO",
      "B2B Lead Generation",
    ],
  };
}

export function buildServiceSchema({
  name,
  description,
  url,
  priceUsd,
  serviceType,
}: {
  name: string;
  description: string;
  url: string;
  priceUsd?: number;
  serviceType: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: `${SITE_URL}${url}`,
    provider: {
      "@type": "Organization",
      name: "AUTOMATEA",
      url: SITE_URL,
    },
    areaServed: ["US", "IN", "GB", "AE", "SG"],
    ...(priceUsd
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "USD",
            price: priceUsd,
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };
}

