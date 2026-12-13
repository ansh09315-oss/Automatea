import type { Metadata } from "next";
import { getSiloBySlug } from "@/data/services";
import { SiloPageTemplate } from "@/components/solutions/SiloPageTemplate";

const silo = getSiloBySlug("acquisition-scale");

export const metadata: Metadata = {
  title: silo.seoTitle,
  description: silo.seoDescription,
  alternates: {
    canonical: silo.href,
  },
};

export default function AcquisitionScalePage() {
  return <SiloPageTemplate silo={silo} />;
}

