"use client";

import React from "react";
import { useCurrency, type DualPrice } from "@/context/CurrencyContext";
import { cn } from "@/lib/utils";

interface PriceDisplayProps {
  price: DualPrice;
  className?: string;
}

// Memoized so price reads stay cheap during USD/INR toggle and slider moves.
export const PriceDisplay = React.memo(function PriceDisplay({
  price,
  className,
}: PriceDisplayProps) {
  const { formatDualPrice } = useCurrency();

  return (
    <span className={cn("tabular-nums font-mono", className)}>
      {formatDualPrice(price)}
    </span>
  );
});
