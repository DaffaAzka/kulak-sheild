"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Package,
  ShieldAlert,
  Sparkles,
  Truck,
  Store,
  Eye,
  Scale,
  Settings,
  Search,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { KemasMark } from "@/components/brand/KemasMark";
import { cn } from "@/components/ui/utils";

interface SidebarProps {
  onOpenSearch: () => void;
}

const navItems = [
  { href: "/overview", label: "Overview", icon: LayoutGrid },
  { href: "/inventory", label: "Bahan Baku", icon: Package },
  { href: "/sourcing", label: "Sourcing & Fraud", icon: ShieldAlert },
  { href: "/recommendations", label: "Recommendations", icon: Sparkles },
  { href: "/orders", label: "Orders & Receive", icon: Truck },
  { href: "/suppliers", label: "Suppliers", icon: Store },
];

const moduleItems = [
  { href: "/watchlist", label: "Watchlist", icon: Eye, tileClass: "bg-[var(--berry)] text-white" },
  { href: "/moderation", label: "Moderation", icon: Scale, tileClass: "bg-[#232719] text-white" },
  { href: "/settings", label: "Settings", icon: Settings, tileClass: "bg-[var(--indigo)] text-white" },
];

export function Sidebar({ onOpenSearch }: SidebarProps) {
  const pathname = usePathname();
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

  return (
    <aside
      className={cn(
        "hidden md:flex flex-col shrink-0 border-r border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-[width] duration-200 sticky top-0 h-[100dvh] z-30",
        collapsed ? "w-[68px]" : "w-[248px]"
      )}
    >
      {/* Brand header */}
      <div className={cn("flex items-center justify-between px-4 h-16 border-b border-[var(--border-hairline)]", collapsed && "justify-center px-2")}>
        <Link href="/" className="flex items-center gap-2.5 min-w-0">
          <KemasMark size={30} className="shrink-0" />
          {!collapsed && (
            <div className="min-w-0">
              <span className="font-display text-base font-bold tracking-tight text-[var(--ink-primary)] block leading-none">
                Kemas
              </span>
              <span className="text-[11px] text-[var(--ink-muted)] block mt-0.5 truncate">
                Banyumas Supply
              </span>
            </div>
          )}
        </Link>
        {!collapsed && (
          <button
            type="button"
            onClick={() => setCollapsed(true)}
            aria-label="Collapse sidebar"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        )}
      </div>

      {collapsed && (
        <div className="flex justify-center pt-3">
          <button
            type="button"
            onClick={() => setCollapsed(false)}
            aria-label="Expand sidebar"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-[var(--ink-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <PanelLeftOpen className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Search trigger */}
      <div className={cn("px-3 pt-4 pb-2", collapsed && "px-2")}>
        <button
          type="button"
          onClick={onOpenSearch}
          aria-label="Open command search"
          className={cn(
            "flex w-full items-center justify-between rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 min-h-[40px] text-sm text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-hover)]/50 transition-colors cursor-pointer",
            collapsed && "justify-center px-0"
          )}
        >
          <span className="flex items-center gap-2">
            <Search className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Search</span>}
          </span>
          {!collapsed && (
            <kbd className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-bento)] px-1.5 font-mono-num text-[11px] font-semibold text-[var(--ink-secondary)]">
              /
            </kbd>
          )}
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-5">
        <div>
          {!collapsed && (
            <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Navigation
            </p>
          )}
          <nav className="space-y-1" aria-label="Primary navigation">
            {navItems.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-[14px] px-3 min-h-[42px] text-sm font-medium transition-colors",
                    collapsed && "justify-center px-0",
                    active
                      ? "bg-[var(--bg-bento)] text-[var(--ink-primary)] font-semibold"
                      : "text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)]/60 hover:text-[var(--ink-primary)]"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-[18px] w-[18px] shrink-0",
                      active ? "text-[var(--ink-primary)] fill-[var(--ink-primary)]/15" : "text-[var(--ink-muted)]"
                    )}
                    strokeWidth={active ? 2.25 : 1.9}
                  />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-[var(--border-hairline)]" />

        <div>
          {!collapsed && (
            <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Modules
            </p>
          )}
          <nav className="space-y-1" aria-label="Module navigation">
            {moduleItems.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-[14px] px-3 min-h-[42px] text-sm font-medium transition-colors",
                    collapsed && "justify-center px-0",
                    active
                      ? "bg-[var(--bg-bento)] text-[var(--ink-primary)] font-semibold"
                      : "text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)]/60 hover:text-[var(--ink-primary)]"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[7px]",
                      item.tileClass
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </span>
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </aside>
  );
}
