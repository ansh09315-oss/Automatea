import React from "react";
import { cn } from "@/lib/utils";

interface BentoGridProps {
  children: React.ReactNode;
  className?: string;
}

export function BentoGrid({ children, className }: BentoGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {children}
    </div>
  );
}

interface BentoCardProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  highlighted?: boolean;
  surface?: "dark" | "light";
}

export function BentoCard({
  children,
  id,
  className,
  highlighted = false,
  surface = "dark",
}: BentoCardProps) {
  const isDark = surface === "dark";

  return (
    <article
      id={id}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 sm:p-7 transition-all duration-300",
        isDark
          ? "bg-[#2A2D32]/85 text-[#F8F9FA] hover:-translate-y-0.5 hover:border-[#FFD60A]/75 hover:shadow-[0_0_32px_-8px_rgba(255,214,10,0.22)]"
          : "bg-white text-[#1C1E21] shadow-sm hover:-translate-y-0.5 hover:border-[#1C1E21] hover:shadow-md",
        highlighted
          ? "border-[#FFD60A] shadow-[0_0_36px_-10px_rgba(255,214,10,0.28)]"
          : isDark
          ? "border-[#34383F]"
          : "border-[#DCE1E7]",
        className
      )}
    >
      {/* Subtle top-edge accent sheen on hover */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100",
          highlighted
            ? "opacity-100 bg-gradient-to-r from-transparent via-[#FFD60A] to-transparent"
            : "bg-gradient-to-r from-transparent via-[#FFD60A]/80 to-transparent"
        )}
      />
      {children}
    </article>
  );
}

