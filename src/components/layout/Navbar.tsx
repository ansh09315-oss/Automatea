"use client";

import React, {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  Globe,
  Menu,
  Search,
  TrendingUp,
  Workflow,
  X,
} from "lucide-react";
import { SERVICE_SILOS, type SiloSlug } from "@/data/services";
import { CurrencyToggle } from "@/components/ui/CurrencyToggle";
import { PriceDisplay } from "@/components/ui/PriceDisplay";
import { cn } from "@/lib/utils";

const SILO_ICONS: Record<SiloSlug, React.ReactNode> = {
  "web-software": <Globe className="h-4 w-4 text-[#FFD60A]" aria-hidden="true" />,
  "workflow-automation": (
    <Workflow className="h-4 w-4 text-[#FFD60A]" aria-hidden="true" />
  ),
  "search-visibility": (
    <Search className="h-4 w-4 text-[#FFD60A]" aria-hidden="true" />
  ),
  "acquisition-scale": (
    <TrendingUp className="h-4 w-4 text-[#FFD60A]" aria-hidden="true" />
  ),
};

const NAV_LINKS = [
  { label: "Growth Partner", href: "/growth-partner" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

type OpenMenuState = {
  kind: "solutions" | "mobile";
  forPath: string;
} | null;

export function Navbar() {
  const pathname = usePathname() ?? "/";
  const dropdownId = useId();
  const mobileDrawerId = useId();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [openMenu, setOpenMenu] = useState<OpenMenuState>(null);

  const solutionsOpen =
    openMenu?.kind === "solutions" && openMenu.forPath === pathname;
  const mobileOpen =
    openMenu?.kind === "mobile" && openMenu.forPath === pathname;

  // Reset transient menu state when React Activity hides the route
  useLayoutEffect(() => {
    return () => {
      setOpenMenu(null);
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenMenu(null);
      }
    }

    function handlePointerDown(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpenMenu((prev) => (prev?.kind === "solutions" ? null : prev));
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, []);

  const isSolutionsActive = pathname.startsWith("/solutions");

  return (
    <header className="sticky top-0 z-50 border-b border-[#2E323B] bg-[#111215]/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Clean Executive Wordmark */}
        <Link
          href="/"
          onNavigate={() => setOpenMenu(null)}
          className="inline-flex items-center text-lg font-bold tracking-[0.14em] text-[#F8F9FA] transition-colors hover:text-[#FFD60A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD60A]"
        >
          <span className="font-display">AUTOMATEA</span>
        </Link>

        {/* Center: Primary Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={solutionsOpen}
              aria-controls={dropdownId}
              onClick={() =>
                setOpenMenu(
                  solutionsOpen ? null : { kind: "solutions", forPath: pathname }
                )
              }
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD60A]",
                isSolutionsActive || solutionsOpen
                  ? "bg-[#2A2D32] text-[#FFD60A]"
                  : "text-[#CBD2DC] hover:bg-[#2A2D32]/70 hover:text-[#F8F9FA]"
              )}
            >
              <span>Solutions</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-200",
                  solutionsOpen && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>

            {solutionsOpen && (
              <div
                id={dropdownId}
                className="absolute left-0 top-full mt-2.5 w-[560px] rounded-2xl border border-[#34383F] bg-[#1C1E21] p-4 shadow-2xl shadow-black/60"
              >
                <div className="mb-3 flex items-center justify-between border-b border-[#34383F] pb-2.5">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#B8BEC8]">
                    Targeted Engineering &amp; Growth Solutions
                  </span>
                  <Link
                    href="/pricing"
                    onNavigate={() => setOpenMenu(null)}
                    className="text-xs font-semibold text-[#FFD60A] hover:underline"
                  >
                    Compare All Tiers
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {SERVICE_SILOS.map((silo) => (
                    <Link
                      key={silo.slug}
                      href={silo.href}
                      onNavigate={() => setOpenMenu(null)}
                      className="group flex flex-col justify-between rounded-xl border border-[#34383F] bg-[#2A2D32]/65 p-3.5 transition-all hover:border-[#FFD60A]/80 hover:bg-[#2A2D32]"
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#34383F] bg-[#1C1E21]">
                          {SILO_ICONS[silo.slug]}
                        </span>
                        <div>
                          <div className="text-sm font-semibold text-[#F8F9FA] group-hover:text-[#FFD60A]">
                            {silo.title}
                          </div>
                          <p className="mt-0.5 line-clamp-2 text-xs text-[#B8BEC8]">
                            {silo.services.map((s) => s.name).join(" • ")}
                          </p>
                        </div>
                      </div>
                      <div className="mt-2.5 flex items-center justify-between border-t border-[#34383F]/70 pt-2 text-xs">
                        <span className="text-[#B8BEC8]">
                          From{" "}
                          <PriceDisplay
                            price={silo.startingPrice}
                            className="font-semibold text-[#F8F9FA]"
                          />
                        </span>
                        <ArrowRight
                          className="h-3.5 w-3.5 text-[#FFD60A] transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onNavigate={() => setOpenMenu(null)}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD60A]",
                  active
                    ? "bg-[#2A2D32] text-[#FFD60A]"
                    : "text-[#CBD2DC] hover:bg-[#2A2D32]/70 hover:text-[#F8F9FA]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Currency Toggle + Sunshine Yellow CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <CurrencyToggle variant="dark" size="sm" />
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[#FFD60A] px-4 py-2.5 text-sm font-bold text-[#1C1E21] shadow-sm transition-all hover:bg-[#ffe142] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD60A]"
          >
            <span>Book Strategy Call</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <CurrencyToggle variant="dark" size="sm" />
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls={mobileDrawerId}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() =>
              setOpenMenu(
                mobileOpen ? null : { kind: "mobile", forPath: pathname }
              )
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#34383F] bg-[#2A2D32] text-[#F8F9FA] hover:border-[#FFD60A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD60A]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id={mobileDrawerId}
          className="border-t border-[#34383F] bg-[#1C1E21] px-4 pb-6 pt-4 lg:hidden"
        >
          <div className="space-y-4">
            <div>
              <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-widest text-[#B8BEC8]">
                Solutions
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {SERVICE_SILOS.map((silo) => (
                  <Link
                    key={silo.slug}
                    href={silo.href}
                    onNavigate={() => setOpenMenu(null)}
                    className="flex items-center justify-between rounded-xl border border-[#34383F] bg-[#2A2D32] px-3.5 py-2.5 text-sm font-medium text-[#F8F9FA] hover:border-[#FFD60A]"
                  >
                    <span className="flex items-center gap-2">
                      {SILO_ICONS[silo.slug]}
                      <span>{silo.title}</span>
                    </span>
                    <PriceDisplay
                      price={silo.startingPrice}
                      className="text-xs text-[#FFD60A]"
                    />
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-[#34383F] pt-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onNavigate={() => setOpenMenu(null)}
                  className={cn(
                    "rounded-lg border px-3.5 py-2.5 text-sm font-medium",
                    pathname === link.href
                      ? "border-[#FFD60A] bg-[#2A2D32] text-[#FFD60A]"
                      : "border-[#34383F] bg-[#2A2D32]/60 text-[#F8F9FA]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <Link
              href="/contact"
              onNavigate={() => setOpenMenu(null)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#FFD60A] px-4 py-3 text-sm font-bold text-[#1C1E21]"
            >
              <span>Book Strategy Call</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
