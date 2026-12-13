import type { Metadata } from "next";
import { getSiloBySlug } from "@/data/services";
import { SiloPageTemplate } from "@/components/solutions/SiloPageTemplate";

const silo = getSiloBySlug("web-software");

export const metadata: Metadata = {
  title: silo.seoTitle,
  description: silo.seoDescription,
  alternates: {
    canonical: silo.href,
  },
};

export default function WebSoftwarePage() {
  return <SiloPageTemplate silo={silo} />;
}

