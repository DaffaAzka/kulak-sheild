"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutGrid,
  Package,
  ShieldCheck,
  Split,
  ClipboardCheck,
  Store,
  ShieldAlert,
  Scale,
  SlidersHorizontal,
  Search,
  PanelLeftClose,
  PanelLeftOpen,
  LogOut,
} from "lucide-react";
import { KemasMark } from "@/components/brand/KemasMark";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/Tooltip";
import { cn } from "@/components/ui/utils";
import { useStore } from "@/lib/store";
import { daysLeft } from "@/lib/format";

interface SidebarProps {
  onOpenSearch: () => void;
}

export function Sidebar({ onOpenSearch }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { state, dispatch } = useStore();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const syncTablet = () => {
      if (window.innerWidth >= 768 && window.innerWidth < 1024) {
        setCollapsed(true);
      } else if (window.innerWidth >= 1024) {
        setCollapsed(false);
      }
    };
    syncTablet();
    window.addEventListener("resize", syncTablet);
    return () => window.removeEventListener("resize", syncTablet);
  }, []);

  const lowStockCount = useMemo(
    () =>
      state.inventory.filter((item) => daysLeft(item.stock, item.burn) <= state.alertBuffer)
        .length,
    [state.inventory, state.alertBuffer]
  );

  const probePending = useMemo(
    () => state.suppliers.some((s) => s.status === "CRITICAL" || s.status === "AMBER"),
    [state.suppliers]
  );

  const orderAlertCount = useMemo(
    () =>
      state.orders.filter(
        (o) =>
          o.status === "Pending Weigh-In" ||
          o.logistic === "RESI ANOMALY" ||
          o.logistic === "SHORT-WEIGHT" ||
          o.logistic === "ONGKIR DISPUTE"
      ).length,
    [state.orders]
  );

  const menuItems = [
    { href: "/overview", label: "Overview", icon: LayoutGrid },
    {
      href: "/inventory",
      label: "Bahan Baku",
      icon: Package,
      pillCount: lowStockCount,
      pillTone: "amber" as const,
    },
    {
      href: "/sourcing",
      label: "Sourcing & Fraud",
      icon: ShieldCheck,
      dotActive: probePending,
      pillTone: "indigo" as const,
    },
    { href: "/recommendations", label: "Recommendations", icon: Split },
    {
      href: "/orders",
      label: "Orders & Receive",
      icon: ClipboardCheck,
      pillCount: orderAlertCount,
      pillTone: "berry" as const,
    },
    { href: "/suppliers", label: "Suppliers", icon: Store },
  ];

  const systemItems = [
    { href: "/watchlist", label: "Watchlist", icon: ShieldAlert },
    ...(state.role === "Moderator"
      ? [{ href: "/moderation", label: "Moderation", icon: Scale, adminPill: true }]
      : []),
    { href: "/settings", label: "Settings", icon: SlidersHorizontal },
  ];

  const initials = state.storeName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("") || "KM";

  const shortKecamatan = state.kecamatan.replace(/^Purwokerto\s+/i, "PWT ");

  const renderNavLink = (item: {
    href: string;
    label: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
    pillCount?: number;
    dotActive?: boolean;
    pillTone?: "amber" | "indigo" | "berry";
    adminPill?: boolean;
  }) => {
    const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
    const Icon = item.icon;
    const hasDot = (item.pillCount && item.pillCount > 0) || item.dotActive;

    const pillClasses =
      item.pillTone === "amber"
        ? "bg-[var(--amber-soft)] text-[var(--amber-text)] border-[var(--amber-border)]"
        : item.pillTone === "berry"
        ? "bg-[var(--berry-soft)] text-[var(--berry-text)] border-[var(--berry-border)]"
        : "bg-[var(--indigo-soft)] text-[var(--indigo-text)] border-[var(--indigo-border)]";

    const dotClasses =
      item.pillTone === "amber"
        ? "bg-[var(--amber-bar)]"
        : item.pillTone === "berry"
        ? "bg-[var(--berry-fill)]"
        : "bg-[var(--indigo-fill)]";

    const linkContent = (
      <Link
        href={item.href}
        aria-label={collapsed ? item.label : undefined}
        className={cn(
          "relative flex h-[40px] items-center gap-2.5 rounded-[12px] px-3 text-[13px] transition-colors",
          collapsed && "justify-center px-0 w-[40px] mx-auto",
          active
            ? "bg-[var(--bg-sidebar-active)] border border-[var(--border-hairline)] shadow-[var(--shadow-card)] text-[var(--ink-primary)] font-semibold"
            : "border border-transparent text-[var(--ink-secondary)] hover:bg-[var(--bg-sidebar-hover)] hover:text-[var(--ink-primary)]"
        )}
      >
        <Icon
          className={cn(
            "h-[18px] w-[18px] shrink-0",
            active ? "text-[var(--ink-primary)]" : "text-[var(--ink-muted)]"
          )}
          strokeWidth={active ? 2.2 : 1.75}
        />
        {!collapsed && <span className="flex-1 truncate">{item.label}</span>}

        {!collapsed && item.pillCount !== undefined && item.pillCount > 0 && (
          <span
            className={cn(
              "font-mono inline-flex h-[20px] min-w-[20px] items-center justify-center rounded-full border px-1.5 text-[11px] font-semibold",
              pillClasses
            )}
          >
            {item.pillCount}
          </span>
        )}

        {!collapsed && item.dotActive && (
          <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", dotClasses)} />
        )}

        {!collapsed && item.adminPill && (
          <span className="font-mono inline-flex h-[20px] items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-recessed)] px-2 text-[11px] font-semibold text-[var(--ink-secondary)]">
            ADMIN
          </span>
        )}

        {collapsed && hasDot && (
          <span
            className={cn(
              "absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full",
              dotClasses
            )}
          />
        )}
      </Link>
    );

    if (!collapsed) return <div key={item.href}>{linkContent}</div>;

    return (
      <Tooltip key={item.href}>
        <TooltipTrigger asChild>{linkContent}</TooltipTrigger>
        <TooltipContent side="right">{item.label}</TooltipContent>
      </Tooltip>
    );
  };

  return (
    <aside
      className={cn(
        "hidden md:flex sticky top-0 h-[100dvh] shrink-0 flex-col border-r border-[var(--border-hairline)] bg-[var(--bg-sidebar)] transition-[width] duration-200 ease-[cubic-bezier(0.2,0,0,1)] z-30",
        collapsed ? "w-[72px]" : "w-[244px]"
      )}
    >
      {/* Header */}
      <div
        className={cn(
          "flex h-16 items-center justify-between px-4",
          collapsed && "justify-center px-2"
        )}
      >
        <Link href="/" className="flex items-center gap-2.5 min-w-0">
          <KemasMark size={26} className="shrink-0" />
          {!collapsed && (
            <span className="font-heading text-[18px] font-bold tracking-[-0.03em] text-[var(--ink-primary)] truncate">
              Kemas
            </span>
          )}
        </Link>
        {!collapsed && (
          <button
            type="button"
            onClick={() => setCollapsed(true)}
            aria-label="Toggle sidebar"
            className="inline-flex h-7 w-7 items-center justify-center rounded-[8px] text-[var(--ink-muted)] hover:bg-[var(--bg-sidebar-hover)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <PanelLeftClose className="h-4 w-4" strokeWidth={1.75} />
          </button>
        )}
      </div>

      {collapsed && (
        <div className="flex justify-center pb-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={() => setCollapsed(false)}
                aria-label="Toggle sidebar"
                className="inline-flex h-7 w-7 items-center justify-center rounded-[8px] text-[var(--ink-muted)] hover:bg-[var(--bg-sidebar-hover)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <PanelLeftOpen className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </TooltipTrigger>
            <TooltipContent side="right">Expand sidebar</TooltipContent>
          </Tooltip>
        </div>
      )}

      {/* Search Trigger */}
      <div className={cn("px-3 pb-4", collapsed && "px-2 flex justify-center")}>
        {collapsed ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Search"
                className="flex h-[40px] w-[40px] items-center justify-center rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] cursor-pointer"
              >
                <Search className="h-[15px] w-[15px]" strokeWidth={1.75} />
              </button>
            </TooltipTrigger>
            <TooltipContent side="right">Search (/)</TooltipContent>
          </Tooltip>
        ) : (
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open command search"
            className="flex h-[38px] w-full items-center justify-between rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-[13px] text-[var(--ink-muted)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Search className="h-[15px] w-[15px] shrink-0" strokeWidth={1.75} />
              <span>Cari...</span>
            </span>
            <kbd className="font-mono inline-flex h-[20px] w-[20px] items-center justify-center rounded-[5px] bg-[var(--bg-sidebar-hover)] text-[11px] font-medium text-[var(--ink-secondary)]">
              /
            </kbd>
          </button>
        )}
      </div>

      {/* Navigation Sections */}
      <div className="flex-1 overflow-y-auto px-3 pb-4">
        {!collapsed && (
          <p className="px-3.5 mb-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-[var(--ink-muted)]">
            Menu
          </p>
        )}
        <nav className="space-y-0.5" aria-label="Menu navigation">
          {menuItems.map(renderNavLink)}
        </nav>

        <div className="mx-3.5 my-3.5 border-t border-[var(--border-hairline)]" />

        {!collapsed && (
          <p className="px-3.5 mb-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-[var(--ink-muted)]">
            System
          </p>
        )}
        <nav className="space-y-0.5" aria-label="System navigation">
          {systemItems.map(renderNavLink)}
        </nav>
      </div>

      {/* Bottom Store & Role Card */}
      <div className="mt-auto border-t border-[var(--border-hairline)] p-3">
        {collapsed ? (
          <div className="flex flex-col items-center gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-xs font-bold text-[var(--ink-primary)]">
                  {initials}
                </div>
              </TooltipTrigger>
              <TooltipContent side="right">
                {state.storeName} · {state.role}
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={() => router.push("/login")}
                  aria-label="Sign out"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] text-[var(--ink-muted)] hover:bg-[var(--bg-sidebar-hover)] hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  <LogOut className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">Sign out</TooltipContent>
            </Tooltip>
          </div>
        ) : (
          <div className="rounded-[14px] bg-[var(--bg-canvas)] p-2.5 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-[var(--ink-primary)] truncate">
                  {state.storeName}
                </p>
                <p className="text-[11px] text-[var(--ink-muted)] truncate">{shortKecamatan}</p>
              </div>
              <button
                type="button"
                onClick={() => router.push("/login")}
                aria-label="Sign out"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] text-[var(--ink-muted)] hover:bg-[var(--bg-sidebar-hover)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="grid grid-cols-2 rounded-full bg-[var(--bg-sidebar-hover)] p-0.5">
              <button
                type="button"
                onClick={() => dispatch({ type: "SET_ROLE", role: "Buyer" })}
                className={cn(
                  "rounded-full py-1 text-[11px] font-semibold transition-colors cursor-pointer",
                  state.role === "Buyer"
                    ? "bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-[var(--shadow-luma-sm)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                )}
              >
                Buyer
              </button>
              <button
                type="button"
                onClick={() => dispatch({ type: "SET_ROLE", role: "Moderator" })}
                className={cn(
                  "rounded-full py-1 text-[11px] font-semibold transition-colors cursor-pointer",
                  state.role === "Moderator"
                    ? "bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-[var(--shadow-luma-sm)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                )}
              >
                Admin
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
