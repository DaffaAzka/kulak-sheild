"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Package,
  ShieldAlert,
  Truck,
  Menu,
  Sparkles,
  Store,
  Eye,
  Scale,
  Settings,
  Search,
} from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/Sheet";
import { cn } from "@/components/ui/utils";

interface MobileBottomNavProps {
  onOpenSearch: () => void;
}

const primarySlots = [
  { href: "/overview", label: "Overview", icon: LayoutGrid },
  { href: "/inventory", label: "Bahan Baku", icon: Package },
  { href: "/sourcing", label: "Sourcing", icon: ShieldAlert },
  { href: "/orders", label: "Orders", icon: Truck },
];

const moreLinks = [
  { href: "/recommendations", label: "Recommendations", icon: Sparkles },
  { href: "/suppliers", label: "Suppliers", icon: Store },
  { href: "/watchlist", label: "Watchlist", icon: Eye },
  { href: "/moderation", label: "Moderation", icon: Scale },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function MobileBottomNav({ onOpenSearch }: MobileBottomNavProps) {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  const activeIdx = primarySlots.findIndex(
    (slot) => pathname === slot.href || pathname.startsWith(`${slot.href}/`)
  );
  const resolvedIdx = activeIdx >= 0 ? activeIdx : 4;
  const ActiveIcon = activeIdx >= 0 ? primarySlots[activeIdx].icon : Menu;

  // Percentage center of the 5 equal slots: 10%, 30%, 50%, 70%, 90%
  const centerPercent = resolvedIdx * 20 + 10;

  return (
    <>
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 inset-x-0 z-40 flex md:hidden flex-col pointer-events-none"
      >
        <div className="relative mx-auto w-full max-w-md pointer-events-auto">
          {/* Gliding protruding 50x50 rounded-diamond active indicator */}
          <div
            className="absolute -top-6 z-20 -translate-x-1/2 transition-[left] duration-300 ease-out"
            style={{ left: `${centerPercent}%` }}
          >
            <div className="flex h-[50px] w-[50px] rotate-45 items-center justify-center rounded-[15px] bg-[var(--ink-primary)] text-[var(--bg-surface)] shadow-[var(--shadow-luma)] border-2 border-[var(--bg-canvas)]">
              <ActiveIcon className="-rotate-45 h-5 w-5 transition-transform duration-200" strokeWidth={2.2} />
            </div>
          </div>

          {/* Concave SVG notch bar */}
          <div className="relative h-[68px] w-full bg-[var(--bg-surface)] border-t border-[var(--border-hairline)] shadow-[0_-4px_20px_rgba(35,39,25,0.06)] pb-[env(safe-area-inset-bottom)]">
            <svg
              viewBox="0 0 100 18"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -top-[14px] left-0 h-[15px] w-full"
              aria-hidden="true"
            >
              <path
                d={`M0,18 L${Math.max(0, centerPercent - 12)},18 C${centerPercent - 6},18 ${centerPercent - 5},2 ${centerPercent},2 C${centerPercent + 5},2 ${centerPercent + 6},18 ${Math.min(100, centerPercent + 12)},18 L100,18 Z`}
                fill="var(--bg-surface)"
              />
            </svg>

            <div className="grid h-full grid-cols-5 items-center">
              {primarySlots.map((slot, idx) => {
                const Icon = slot.icon;
                const isActive = idx === resolvedIdx;
                return (
                  <Link
                    key={slot.href}
                    href={slot.href}
                    aria-label={slot.label}
                    className="flex h-full min-h-[44px] items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                  >
                    {!isActive && <Icon className="h-5 w-5" strokeWidth={1.9} />}
                  </Link>
                );
              })}

              <button
                type="button"
                onClick={() => setMoreOpen(true)}
                aria-label="More navigation"
                className="flex h-full min-h-[44px] items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                {resolvedIdx !== 4 && <Menu className="h-5 w-5" strokeWidth={1.9} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <Sheet open={moreOpen} onOpenChange={setMoreOpen}>
        <SheetContent side="bottom">
          <SheetHeader>
            <SheetTitle>More Modules</SheetTitle>
          </SheetHeader>
          <div className="mt-4 space-y-2">
            <button
              type="button"
              onClick={() => {
                setMoreOpen(false);
                onOpenSearch();
              }}
              className="flex w-full items-center gap-3 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-bento)] px-4 min-h-[46px] text-sm font-medium text-[var(--ink-primary)] cursor-pointer"
            >
              <Search className="h-4 w-4 text-[var(--ink-muted)]" />
              <span>Quick Search</span>
            </button>

            {moreLinks.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMoreOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-[14px] px-4 min-h-[46px] text-sm font-medium transition-colors",
                    active
                      ? "bg-[var(--bg-bento)] text-[var(--ink-primary)] font-semibold"
                      : "text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)]"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
