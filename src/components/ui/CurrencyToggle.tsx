"use client";

import React from "react";
import { useCurrency } from "@/context/CurrencyContext";
import { cn } from "@/lib/utils";

interface CurrencyToggleProps {
  variant?: "dark" | "light";
  size?: "sm" | "md";
  className?: string;
}

// Memoized so USD/INR toggles never block the main thread or cause INP spikes.
export const CurrencyToggle = React.memo(function CurrencyToggle({
  variant = "dark",
  size = "sm",
  className,
}: CurrencyToggleProps) {
  const { currency, setCurrency } = useCurrency();

  const containerBg =
    variant === "dark"
      ? "bg-[#2A2D32] border-[#34383F]"
      : "bg-[#EAECEF] border-[#D0D5DD]";

  const inactiveText =
    variant === "dark"
      ? "text-[#CBD2DC] hover:text-[#F8F9FA]"
      : "text-[#34383F] hover:text-[#1C1E21]";

  const sizeStyles =
    size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-sm";

  return (
    <div
      role="group"
      aria-label="Currency selector"
      className={cn(
        "inline-flex items-center rounded-full border p-0.5 transition-colors",
        containerBg,
        className
      )}
    >
      <button
        type="button"
        onClick={() => setCurrency("USD")}
        aria-pressed={currency === "USD"}
        className={cn(
          "rounded-full font-semibold tracking-wide transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD60A]",
          sizeStyles,
          currency === "USD"
            ? "bg-[#FFD60A] text-[#1C1E21] shadow-sm"
            : inactiveText
        )}
      >
        USD ($)
      </button>
      <button
        type="button"
        onClick={() => setCurrency("INR")}
        aria-pressed={currency === "INR"}
        className={cn(
          "rounded-full font-semibold tracking-wide transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD60A]",
          sizeStyles,
          currency === "INR"
            ? "bg-[#FFD60A] text-[#1C1E21] shadow-sm"
            : inactiveText
        )}
      >
        INR (₹)
      </button>
    </div>
  );
});
