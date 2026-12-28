"use client";

import React from "react";
import Link from "next/link";
import * as Popover from "@radix-ui/react-popover";
import { Bell, Moon, Search, Sun } from "lucide-react";
import { KemasMark } from "@/components/brand/KemasMark";
import { useStore } from "@/lib/store";
import { daysLeft } from "@/lib/format";

interface TopBarProps {
  title?: string;
  onOpenSearch: () => void;
}

export function TopBar({ title, onOpenSearch }: TopBarProps) {
  const { state, dispatch } = useStore();
  const routeTitle = title || state.storeName;

  const lowCount = state.inventory.filter(
    (item) => daysLeft(item.stock, item.burn) <= state.alertBuffer
  ).length;
  const weighInCount = state.orders.filter((o) => o.status === "Pending Weigh-In").length;
  const alertTotal = lowCount + weighInCount;

  return (
    <header className="sticky top-0 z-30 flex h-[56px] items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 sm:px-6">
      {/* Desktop breadcrumb */}
      <div className="hidden md:flex items-center gap-2 min-w-0 max-w-[360px]">
        <span className="text-[13px] text-[var(--ink-muted)] truncate">{state.storeName}</span>
        <span className="text-[13px] text-[var(--ink-muted)]">/</span>
        <h1 className="font-heading text-[16px] font-semibold tracking-[-0.015em] text-[var(--ink-primary)] truncate">
          {routeTitle}
        </h1>
      </div>

      {/* Mobile brand + short route title (2 elements left) */}
      <div className="flex md:hidden items-center gap-2.5 min-w-0">
        <Link href="/" aria-label="Kemas home" className="shrink-0">
          <KemasMark size={26} />
        </Link>
        <h1 className="font-heading text-[16px] font-semibold tracking-[-0.015em] text-[var(--ink-primary)] truncate">
          {routeTitle}
        </h1>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2 shrink-0">
        {/* Desktop mono demo pill */}
        <span className="hidden md:inline-flex font-mono h-[24px] items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-[11px] font-medium text-[var(--ink-muted)]">
          Data contoh Banyumas
        </span>

        {/* Mobile search button */}
        <button
          type="button"
          onClick={onOpenSearch}
          aria-label="Search"
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-recessed)] cursor-pointer"
        >
          <Search className="h-4 w-4" strokeWidth={1.75} />
        </button>

        {/* Desktop theme toggle */}
        <button
          type="button"
          onClick={() =>
            dispatch({ type: "SET_THEME", theme: state.theme === "light" ? "dark" : "light" })
          }
          aria-label="Toggle theme"
          className="hidden md:inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-recessed)] cursor-pointer"
        >
          {state.theme === "light" ? (
            <Moon className="h-4 w-4" strokeWidth={1.75} />
          ) : (
            <Sun className="h-4 w-4" strokeWidth={1.75} />
          )}
        </button>

        {/* Notification bell popover */}
        <Popover.Root>
          <Popover.Trigger asChild>
            <button
              type="button"
              aria-label="Notifications"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-recessed)] cursor-pointer"
            >
              <Bell className="h-4 w-4" strokeWidth={1.75} />
              {alertTotal > 0 && (
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[var(--berry-fill)]" />
              )}
            </button>
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Content
              align="end"
              sideOffset={8}
              className="z-50 w-72 rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-float)]"
            >
              <p className="font-heading text-sm font-semibold text-[var(--ink-primary)]">
                Supply Alerts
              </p>
              <div className="mt-2.5 divide-y divide-[var(--row-divider)] text-xs">
                <Link href="/inventory" className="block py-2 hover:text-[var(--ink-primary)]">
                  <span className="font-semibold">{lowCount} bahan pokok</span> below {state.alertBuffer}-day buffer
                </Link>
                <Link href="/orders" className="block py-2 hover:text-[var(--ink-primary)]">
                  <span className="font-semibold">{weighInCount} order</span> pending scale weigh-in
                </Link>
              </div>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      </div>
    </header>
  );
}
