"use client";

import Link from "next/link";
import * as Tooltip from "@radix-ui/react-tooltip";
import {
  Boxes,
  ChevronLeft,
  ChevronRight,
  Gavel,
  LayoutDashboard,
  Search,
  ShieldAlert,
  SlidersHorizontal,
  Split,
  Store,
  Truck,
  X,
  type LucideIcon,
} from "lucide-react";
import type { Dispatch } from "react";
import type { Action } from "@/src/lib/store";
import { KemasMark } from "@/src/components/brand/KemasMark";

type Props = {
  pathname: string;
  collapsed: boolean;
  onToggle: () => void;
  onSearch: () => void;
  storeName: string;
  kecamatan: string;
  role: "Buyer" | "Moderator";
  lowStockCount: number;
  activeProbeCount: number;
  pendingOrderCount: number;
  onSignOut: () => void;
  dispatch: Dispatch<Action>;
};

const primaryItems: { href: string; label: string; icon: LucideIcon; count?: "low" | "probe" | "orders" }[] = [
  { href: "/overview", label: "Overview", icon: LayoutDashboard },
  { href: "/inventory", label: "Bahan Baku", icon: Boxes, count: "low" },
  { href: "/sourcing", label: "Sourcing & Fraud", icon: ShieldAlert, count: "probe" },
  { href: "/recommendations", label: "Recommendations", icon: Split },
  { href: "/orders", label: "Orders & Receive", icon: Truck, count: "orders" },
  { href: "/suppliers", label: "Suppliers", icon: Store },
];

export function Sidebar({
  pathname,
  collapsed,
  onToggle,
  onSearch,
  storeName,
  kecamatan,
  role,
  lowStockCount,
  activeProbeCount,
  pendingOrderCount,
  onSignOut,
}: Props) {
  const countFor = (count?: "low" | "probe" | "orders") =>
    count === "low" ? lowStockCount : count === "probe" ? activeProbeCount : count === "orders" ? pendingOrderCount : 0;

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const secondaryItems: { href: string; label: string; icon: LucideIcon; tile: string }[] = [
    { href: "/watchlist", label: "Watchlist", icon: ShieldAlert, tile: "bg-[var(--berry)] text-white" },
    { href: "/moderation", label: "Moderation", icon: Gavel, tile: "bg-[var(--ink-primary)] text-[var(--bg-surface)]" },
    { href: "/settings", label: "Settings", icon: SlidersHorizontal, tile: "bg-[var(--indigo)] text-white" },
  ];

  return (
    <Tooltip.Provider delayDuration={180}>
      <aside
        className="fixed inset-y-0 left-0 z-30 hidden md:flex flex-col border-r border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-[width] duration-200 ease-[cubic-bezier(0.2,0,0,1)]"
        style={{ width: collapsed ? 68 : 248 }}
      >
        <div className="h-[58px] px-4 pt-4 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <KemasMark size={26} title="Kemas" />
            {!collapsed && <strong className="text-[17px] font-bold tracking-[-0.03em] text-[var(--ink-primary)]">Kemas</strong>}
          </div>
          <button
            type="button"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={onToggle}
            className="w-8 h-8 shrink-0 rounded-[8px] text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)] flex items-center justify-center"
          >
            {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
          </button>
        </div>

        {collapsed ? (
          <div className="px-[15px] pb-5">
            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <button type="button" aria-label="Search (/)" onClick={onSearch} className="w-[38px] h-[38px] rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-muted)] flex items-center justify-center">
                  <Search size={15} />
                </button>
              </Tooltip.Trigger>
              <Tooltip.Portal><Tooltip.Content side="right" className="rounded-[8px] bg-[var(--ink-primary)] px-2 py-1 text-[11px] text-[var(--bg-surface)]">Search (/)</Tooltip.Content></Tooltip.Portal>
            </Tooltip.Root>
          </div>
        ) : (
          <div className="px-3.5 pb-5">
            <button type="button" onClick={onSearch} className="h-10 w-full px-3 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] flex items-center justify-between text-[13px] text-[var(--ink-muted)]">
              <span className="flex items-center gap-2"><Search size={15} />Search</span>
              <span className="w-5 h-5 rounded-[5px] bg-[var(--bg-subtle)] text-[var(--ink-muted)] mono text-[11px] font-semibold flex items-center justify-center">/</span>
            </button>
          </div>
        )}

        <nav className="flex-1 overflow-y-auto" aria-label="Main navigation">
          <div>
            {!collapsed && <div className="px-4 mb-2 text-[10.5px] font-semibold tracking-[0.07em] text-[#98A2B3]">NAVIGATION</div>}
            {primaryItems.map((item) => {
              const active = isActive(item.href);
              const count = countFor(item.count);
              const Icon = item.icon;
              const link = (
                <Link
                  href={item.href}
                  aria-label={collapsed ? item.label : undefined}
                  className={`h-[40px] mb-0.5 rounded-[10px] flex items-center gap-2.5 text-[14px] transition-colors ${
                    collapsed ? "mx-auto w-[40px] justify-center" : "mx-3 px-3"
                  } ${active ? "bg-[var(--bg-subtle)] text-[var(--ink-primary)] font-bold" : "text-[var(--ink-muted)] font-medium hover:bg-[var(--bg-canvas)] hover:text-[var(--ink-primary)]"}`}
                >
                  <div className="relative flex items-center gap-2.5">
                    <Icon
                      size={17}
                      strokeWidth={active ? 2.3 : 1.8}
                      fill={active ? "currentColor" : "none"}
                      className={active ? "text-[var(--ink-primary)]" : "text-[var(--ink-muted)]"}
                    />
                    {!collapsed && (
                      <>
                        <span className="flex-1">{item.label}</span>
                        {count > 0 && (
                          <span
                            className={`mono min-w-[20px] text-center px-1.5 py-0.5 rounded-[5px] text-[10.5px] font-semibold ${
                              item.count === "orders"
                                ? "bg-[#FEF2F2] text-[#DC2626] dark:bg-[rgba(239,68,68,.12)]"
                                : item.count === "probe"
                                  ? "bg-[#F0F9FF] text-[#0284C7] dark:bg-[rgba(14,165,233,.12)]"
                                  : "bg-[#FFFBEB] text-[#B45309] dark:bg-[rgba(245,158,11,.12)]"
                            }`}
                          >
                            {count}
                          </span>
                        )}
                      </>
                    )}
                    {collapsed && count > 0 && (
                      <span
                        className={`absolute -right-1.5 -top-1.5 w-[6px] h-[6px] rounded-full ${
                          item.count === "orders" ? "bg-[#EF4444]" : item.count === "probe" ? "bg-[#0EA5E9]" : "bg-[#F59E0B]"
                        }`}
                      />
                    )}
                  </div>
                </Link>
              );
              return collapsed ? (
                <Tooltip.Root key={item.href}>
                  <Tooltip.Trigger asChild>{link}</Tooltip.Trigger>
                  <Tooltip.Portal><Tooltip.Content side="right" className="rounded-[8px] bg-[var(--ink-primary)] px-2 py-1 text-[11px] text-[var(--bg-surface)]">{item.label}</Tooltip.Content></Tooltip.Portal>
                </Tooltip.Root>
              ) : <div key={item.href}>{link}</div>;
            })}
          </div>

          <div className="mx-4 my-4 border-t border-[#ECEEF2] dark:border-[#1F242A]" />

          <div>
            {!collapsed && <div className="px-4 mb-2 text-[10.5px] font-semibold tracking-[0.07em] text-[#98A2B3]">MODULES</div>}
            {secondaryItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              const link = (
                <Link
                  href={item.href}
                  aria-label={collapsed ? item.label : undefined}
                  className={`h-[40px] mb-0.5 rounded-[10px] flex items-center gap-2.5 text-[14px] transition-colors ${
                    collapsed ? "mx-auto w-[40px] justify-center" : "mx-3 px-3"
                  } ${active ? "bg-[var(--bg-subtle)] text-[var(--ink-primary)] font-bold" : "text-[var(--ink-muted)] font-medium hover:bg-[var(--bg-canvas)] hover:text-[var(--ink-primary)]"}`}
                >
                  <span className={`w-[22px] h-[22px] shrink-0 rounded-[6px] flex items-center justify-center ${item.tile}`}>
                    <Icon size={13} strokeWidth={2} />
                  </span>
                  {!collapsed && (
                    <>
                      <span className="flex-1">{item.label}</span>
                      {item.href === "/moderation" && role === "Moderator" && <span className="mono text-[8px] text-[#98A2B3] border border-[#D0D5DD] rounded-[4px] px-1 py-0.5">ADMIN</span>}
                    </>
                  )}
                </Link>
              );
              return collapsed ? (
                <Tooltip.Root key={item.href}>
                  <Tooltip.Trigger asChild>{link}</Tooltip.Trigger>
                  <Tooltip.Portal><Tooltip.Content side="right" className="rounded-[8px] bg-[var(--ink-primary)] px-2 py-1 text-[11px] text-[var(--bg-surface)]">{item.label}</Tooltip.Content></Tooltip.Portal>
                </Tooltip.Root>
              ) : <div key={item.href}>{link}</div>;
            })}
          </div>
        </nav>

        <div className="mt-auto p-3 border-t border-[#ECEEF2] dark:border-[#1F242A]">
          {collapsed ? (
            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <button type="button" onClick={onSignOut} aria-label="Sign out" className="w-[42px] h-[34px] rounded-[8px] mx-auto text-[#667085] hover:bg-[#F2F4F7] flex items-center justify-center">
                  <X size={16} />
                </button>
              </Tooltip.Trigger>
              <Tooltip.Portal><Tooltip.Content side="right" className="rounded-[8px] bg-[var(--ink-primary)] px-2 py-1 text-[11px] text-[var(--bg-surface)]">Sign out</Tooltip.Content></Tooltip.Portal>
            </Tooltip.Root>
          ) : (
            <>
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[12px] font-bold truncate">{storeName}</div>
                  <div className="mono text-[9px] text-[#667085] dark:text-[#717B8A] truncate">{kecamatan}</div>
                </div>
                <button type="button" aria-label="Sign out" onClick={onSignOut} className="w-8 h-8 shrink-0 rounded-[6px] text-[#667085] hover:bg-[#F2F4F7] dark:hover:bg-[#1C2026] flex items-center justify-center">
                  <X size={15} />
                </button>
              </div>
            </>
          )}
        </div>
      </aside>
    </Tooltip.Provider>
  );
}
