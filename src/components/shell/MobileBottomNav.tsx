"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowLeftRight,
  ClipboardList,
  Gavel,
  LayoutGrid,
  Moon,
  MoreHorizontal,
  Package,
  ShieldAlert,
  SlidersHorizontal,
  Split,
  Store,
  Sun,
  X,
  type LucideIcon,
} from "lucide-react";

type Props = {
  pathname: string;
  role: "Buyer" | "Moderator";
  theme: "light" | "dark";
  storeName: string;
  kecamatan: string;
  lowStockCount: number;
  activeProbeCount: number;
  pendingOrderCount: number;
  onSetRole: (role: "Buyer" | "Moderator") => void;
  onSetTheme: (theme: "light" | "dark") => void;
  onSignOut: () => void;
};

const slots: { match: (pathname: string) => boolean; href: string; label: string; icon: LucideIcon; dot?: "low" | "probe" | "orders" }[] = [
  { match: (pathname) => pathname === "/overview" || pathname === "/onboarding", href: "/overview", label: "Overview", icon: LayoutGrid },
  { match: (pathname) => pathname === "/inventory" || pathname.startsWith("/inventory/"), href: "/inventory", label: "Bahan Baku", icon: Package, dot: "low" },
  { match: (pathname) => pathname === "/sourcing" || pathname.startsWith("/sourcing/") || pathname === "/recommendations", href: "/sourcing", label: "Sourcing", icon: ArrowLeftRight, dot: "probe" },
  { match: (pathname) => pathname === "/orders" || pathname.startsWith("/orders/"), href: "/orders", label: "Orders", icon: ClipboardList, dot: "orders" },
  { match: () => false, href: "#more", label: "More", icon: MoreHorizontal },
];

export function MobileBottomNav({
  pathname,
  role,
  theme,
  storeName,
  kecamatan,
  lowStockCount,
  activeProbeCount,
  pendingOrderCount,
  onSetRole,
  onSetTheme,
  onSignOut,
}: Props) {
  const [moreOpen, setMoreOpen] = useState(false);
  const matchedIndex = slots.findIndex((slot, index) => index < 4 && slot.match(pathname));
  const activeIndex = moreOpen ? 4 : matchedIndex >= 0 ? matchedIndex : 0;

  useEffect(() => {
    if (moreOpen) return;
  }, [moreOpen]);

  const dotCount = (dot?: "low" | "probe" | "orders") =>
    dot === "low" ? lowStockCount : dot === "probe" ? activeProbeCount : dot === "orders" ? pendingOrderCount : 0;

  const center = 100 + activeIndex * 200;
  const left = center - 78;
  const right = center + 78;
  const notchPath = `M0 20 L${left - 24} 20 C${left - 10} 20 ${left - 8} 20 ${left} 20 C${left + 18} 20 ${left + 30} 64 ${center} 64 C${right - 30} 64 ${right - 18} 20 ${right} 20 C${right + 8} 20 ${right + 10} 20 ${right + 24} 20 L1000 20 L1000 64 L0 64 Z`;

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-50 h-[86px] md:hidden pointer-events-none">
        <svg
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[64px] w-full pointer-events-auto"
          viewBox="0 0 1000 64"
          preserveAspectRatio="none"
        >
          <defs>
            <filter id="mobile-nav-shadow" x="-10%" y="-100%" width="120%" height="260%">
              <feDropShadow dx="0" dy="-4" stdDeviation="8" floodColor="#232719" floodOpacity=".06" />
            </filter>
          </defs>
          <motion.path
            filter="url(#mobile-nav-shadow)"
            fill="var(--bg-surface)"
            stroke="var(--border-hairline)"
            strokeWidth="1"
            animate={{ d: notchPath }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>

        <motion.div
          className="pointer-events-auto absolute z-[52] top-[5px] w-[50px] h-[50px] rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[0_8px_20px_rgba(35,39,25,.12)]"
          style={{ marginLeft: -25 }}
          animate={{ left: `${activeIndex * 20 + 10}%`, rotate: 45 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          {(() => {
            const Icon = activeIndex === 4 ? MoreHorizontal : slots[activeIndex].icon;
            return (
              <motion.div
                key={`${activeIndex}-${pathname}`}
                className="absolute inset-0 flex items-center justify-center -rotate-45 text-[var(--ink-primary)]"
                initial={{ opacity: 0, scale: 0.82 }}
                animate={{ opacity: 1, scale: [0.82, 1.05, 1] }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <Icon size={21} strokeWidth={2} />
              </motion.div>
            );
          })()}
        </motion.div>

        <nav aria-label="Mobile navigation" className="absolute inset-x-0 bottom-0 h-[64px] grid grid-cols-5 pointer-events-auto">
          {slots.map((slot, index) => {
            const Icon = slot.icon;
            const count = dotCount(slot.dot);
            const ownsDiamond = activeIndex === index;

            if (index === 4) {
              return (
                <button
                  key={slot.label}
                  type="button"
                  aria-label="More"
                  onClick={() => setMoreOpen(true)}
                  className="relative h-[64px] flex items-center justify-center text-[#8E99A8] focus-visible:outline-2 focus-visible:outline-[#0284C7]"
                >
                  <Icon size={21} strokeWidth={1.75} className={ownsDiamond ? "opacity-0 scale-75" : "transition-opacity"} />
                </button>
              );
            }

            return (
              <Link
                key={slot.label}
                href={slot.href}
                aria-label={slot.label}
                className="relative h-[64px] flex items-center justify-center text-[#8E99A8] focus-visible:outline-2 focus-visible:outline-[#0284C7]"
              >
                <motion.span
                  animate={{ opacity: ownsDiamond ? 0 : 1, scale: ownsDiamond ? 0.75 : 1 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  <Icon size={21} strokeWidth={1.75} />
                  {count > 0 && (
                    <span
                      className={`absolute -right-[7px] -top-[5px] w-[6px] h-[6px] rounded-full ${
                        slot.dot === "orders" ? "bg-[#EF4444]" : slot.dot === "probe" ? "bg-[#0EA5E9]" : "bg-[#F59E0B]"
                      }`}
                    />
                  )}
                </motion.span>
                <span className="sr-only">{slot.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <Dialog.Root open={moreOpen} onOpenChange={setMoreOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[80] bg-[rgba(35,39,25,.28)] md:hidden" />
          <Dialog.Content className="fixed inset-x-0 bottom-0 z-[81] max-h-[88dvh] md:hidden overflow-y-auto rounded-t-[24px] border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 pb-[calc(env(safe-area-inset-bottom)+18px)] pt-3">
            <Dialog.Title className="sr-only">More navigation</Dialog.Title>
            <Dialog.Description className="sr-only">Additional Kemas sections and preferences</Dialog.Description>
            <div className="mx-auto mb-3 h-1 w-10 rounded-[4px] bg-[#D0D5DD]" />
            <div className="grid grid-cols-2 gap-2">
              {[
                { href: "/recommendations", label: "Recommendations", icon: Split, tile: "bg-[#0284C7] text-white" },
                { href: "/suppliers", label: "Suppliers", icon: Store, tile: "bg-[var(--ink-primary)] text-[var(--bg-surface)]" },
                { href: "/watchlist", label: "Watchlist", icon: ShieldAlert, tile: "bg-[#DC2626] text-white" },
                { href: "/moderation", label: "Moderation", icon: Gavel, tile: "bg-[var(--ink-primary)] text-[var(--bg-surface)]" },
                { href: "/settings", label: "Settings", icon: SlidersHorizontal, tile: "bg-[#0284C7] text-white" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMoreOpen(false)}
                  className="h-[58px] rounded-[10px] border border-[#ECEEF2] px-3 flex items-center gap-2.5 text-[13px] font-medium text-[#344054] dark:border-[#1F242A] dark:text-[#A1A9B5]"
                >
                  <span className={`w-[22px] h-[22px] rounded-[6px] flex items-center justify-center ${item.tile}`}><item.icon size={13} /></span>
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-3 rounded-[10px] border border-[#ECEEF2] p-3 dark:border-[#1F242A]">
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <div className="text-[12px] font-bold">{storeName}</div>
                  <div className="mono text-[9px] text-[#667085]">{kecamatan}</div>
                </div>
                <button type="button" aria-label="Close more menu" onClick={() => setMoreOpen(false)} className="w-8 h-8 rounded-[8px] flex items-center justify-center text-[#667085]"><X size={15} /></button>
              </div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <div className="flex rounded-[8px] border border-[var(--border-hairline)] p-0.5">
                  {(["Buyer", "Moderator"] as const).map((itemRole) => (
                    <button key={itemRole} type="button" onClick={() => onSetRole(itemRole)} className={`h-8 px-3 rounded-[6px] text-[11px] ${role === itemRole ? "bg-[#F4F5F7] font-bold dark:bg-[#1C2026]" : "text-[#667085]"}`}>{itemRole}</button>
                  ))}
                </div>
                <button type="button" aria-label="Toggle theme" onClick={() => onSetTheme(theme === "dark" ? "light" : "dark")} className="w-8 h-8 rounded-[8px] border border-[var(--border-hairline)] flex items-center justify-center">
                  {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
                </button>
                <button type="button" onClick={onSignOut} className="h-8 rounded-[8px] border border-[var(--berry-border)] px-3 text-[11px] font-semibold text-[var(--berry-text)]">Sign Out</button>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
