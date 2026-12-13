import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-[#1C1E21] px-4 py-20 text-[#F8F9FA]">
      <div className="max-w-lg rounded-3xl border border-[#34383F] bg-[#2A2D32]/85 p-8 text-center sm:p-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#34383F] bg-[#1C1E21] text-[#FFD60A]">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="mt-5 font-mono text-xs font-bold uppercase tracking-widest text-[#FFD60A]">
          404 • Route Not Found
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#F8F9FA]">
          This Architecture Endpoint Does Not Exist.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#CBD2DC]">
          Return to the AUTOMATEA home page or inspect our 4 service silos and
          industry playbooks.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#FFD60A] px-5 py-3 text-sm font-bold text-[#1C1E21] hover:bg-[#ffe142]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-xl border border-[#34383F] bg-[#1C1E21] px-5 py-3 text-sm font-semibold text-[#F8F9FA] hover:border-[#FFD60A]"
          >
            Book Strategy Call
          </Link>
        </div>
      </div>
    </section>
  );
}

