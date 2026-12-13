"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

export type CurrencyCode = "USD" | "INR";

export interface DualPrice {
  usd: number;
  inr: number;
  suffix?: string;
}

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (next: CurrencyCode) => void;
  toggleCurrency: () => void;
  symbol: "$" | "₹";
  formatNumber: (amount: number, overrideCurrency?: CurrencyCode) => string;
  formatDualPrice: (price: DualPrice) => string;
}

const STORAGE_KEY = "automatea_currency";
const CURRENCY_EVENT = "automatea:currency-change";

const CurrencyContext = createContext<CurrencyContextValue | undefined>(
  undefined
);

const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function readStoredCurrency(): CurrencyCode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "INR" ? "INR" : "USD";
  } catch {
    return "USD";
  }
}

function subscribeCurrency(onStoreChange: () => void): () => void {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) {
      onStoreChange();
    }
  };
  const handleLocalChange = () => onStoreChange();

  window.addEventListener("storage", handleStorage);
  window.addEventListener(CURRENCY_EVENT, handleLocalChange);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(CURRENCY_EVENT, handleLocalChange);
  };
}

function getServerCurrency(): CurrencyCode {
  return "USD";
}

export function CurrencyProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const currency = useSyncExternalStore(
    subscribeCurrency,
    readStoredCurrency,
    getServerCurrency
  );

  const setCurrency = useCallback((next: CurrencyCode) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access restrictions (e.g., private mode)
    }
    window.dispatchEvent(new Event(CURRENCY_EVENT));
  }, []);

  const toggleCurrency = useCallback(() => {
    const current = readStoredCurrency();
    const next: CurrencyCode = current === "USD" ? "INR" : "USD";
    setCurrency(next);
  }, [setCurrency]);

  const formatNumber = useCallback(
    (amount: number, overrideCurrency?: CurrencyCode) => {
      const active = overrideCurrency ?? currency;
      const safeAmount = Number.isFinite(amount) ? Math.round(amount) : 0;
      return active === "INR"
        ? inrFormatter.format(safeAmount)
        : usdFormatter.format(safeAmount);
    },
    [currency]
  );

  const formatDualPrice = useCallback(
    (price: DualPrice) => {
      const formatted =
        currency === "INR"
          ? inrFormatter.format(price.inr)
          : usdFormatter.format(price.usd);
      return price.suffix ? `${formatted} ${price.suffix}` : formatted;
    },
    [currency]
  );

  const value = useMemo<CurrencyContextValue>(
    () => ({
      currency,
      setCurrency,
      toggleCurrency,
      symbol: currency === "INR" ? "₹" : "$",
      formatNumber,
      formatDualPrice,
    }),
    [currency, setCurrency, toggleCurrency, formatNumber, formatDualPrice]
  );

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return ctx;
}
