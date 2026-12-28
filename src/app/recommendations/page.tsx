"use client";

import React, { useState } from "react";
import { CheckCircle2, Lock, RefreshCw } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/Dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/Sheet";
import { formatIDR } from "@/lib/format";

const strategies = [
  {
    id: "split",
    title: "Cheapest Safe Split",
    badge: "Recommended",
    badgeVariant: "olive" as const,
    total: 503500,
    savings: 42500,
    vendors: ["Depot Sriwijaya (COD)", "UD Makmur (COD)"],
  },
  {
    id: "cod",
    title: "100% COD One-Stop",
    badge: "Single Drop",
    badgeVariant: "amber" as const,
    total: 521000,
    savings: 25000,
    vendors: ["Depot Sriwijaya (COD)"],
  },
  {
    id: "margin",
    title: "Margin & Bundle Optimizer",
    badge: "Bulk Par",
    badgeVariant: "indigo" as const,
    total: 498000,
    savings: 48000,
    vendors: ["UD Makmur", "Toko Berkah"],
  },
];

export default function RecommendationsPage() {
  const [selectedId, setSelectedId] = useState("split");
  const [smartSub, setSmartSub] = useState(true);
  const [swapOpen, setSwapOpen] = useState(false);
  const [receiptOpen, setReceiptOpen] = useState(false);

  const selected = strategies.find((s) => s.id === selectedId) ?? strategies[0];

  return (
    <AppShell title="Recommendations">
      <div className="space-y-5 pb-24">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold">Safe Split Strategies</h2>
            <p className="text-sm text-[var(--ink-secondary)]">
              Compare verified Banyumas bundles before locking your Purchase Order.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSmartSub((v) => !v)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold cursor-pointer ${
              smartSub
                ? "border-[var(--olive-border)] bg-[var(--olive-soft)] text-[var(--olive-text)]"
                : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]"
            }`}
          >
            Smart Substitute: {smartSub ? "ON" : "OFF"}
          </button>
        </div>

        {/* 3 equal-height Luma strategy cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          {strategies.map((strat) => {
            const active = strat.id === selectedId;
            return (
              <Card
                key={strat.id}
                className={`p-6 flex flex-col justify-between gap-4 cursor-pointer transition-colors ${
                  active ? "border-2 border-[var(--amber)]" : ""
                }`}
                onClick={() => setSelectedId(strat.id)}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={strat.badgeVariant}>{strat.badge}</Badge>
                    {active && <CheckCircle2 className="h-5 w-5 text-[var(--amber)]" />}
                  </div>
                  <h3 className="font-display text-lg font-bold">{strat.title}</h3>
                  <p className="font-mono-num text-2xl font-bold text-[var(--ink-primary)]">
                    {formatIDR(strat.total)}
                  </p>
                  <p className="text-xs text-[var(--olive-text)] font-semibold">
                    Saves {formatIDR(strat.savings)} vs. HET/HAP
                  </p>
                  <ul className="space-y-1 text-xs text-[var(--ink-secondary)] pt-2 border-t border-[var(--border-row)]">
                    {strat.vendors.map((v) => (
                      <li key={v}>{v}</li>
                    ))}
                  </ul>
                </div>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSwapOpen(true);
                  }}
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Swap Supplier
                </Button>
              </Card>
            );
          })}
        </div>

        {/* Sticky HITL Gate #2 bar */}
        <div className="fixed bottom-[88px] md:bottom-4 inset-x-4 md:left-[264px] md:right-6 z-30">
          <Card className="mx-auto max-w-5xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-2 border-[var(--amber)]">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--amber-text)]">
                HITL Gate #2 · Human Approval Required
              </p>
              <p className="text-sm font-semibold">
                {selected.title} · {formatIDR(selected.total)}
              </p>
            </div>
            <Button size="md" onClick={() => setReceiptOpen(true)}>
              <Lock className="h-4 w-4" />
              Approve &amp; Lock PO
            </Button>
          </Card>
        </div>

        {/* Swap Supplier Sheet */}
        <Sheet open={swapOpen} onOpenChange={setSwapOpen}>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Swap Verified Supplier</SheetTitle>
            </SheetHeader>
            <div className="mt-4 space-y-3">
              {["Depot Sriwijaya (Green · Risk 14)", "UD Makmur (Green · Risk 18)", "Toko Berkah (Green · Risk 21)"].map(
                (name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setSwapOpen(false)}
                    className="w-full text-left rounded-[14px] border border-[var(--border-hairline)] p-3.5 text-sm font-medium hover:bg-[var(--bg-hover)] cursor-pointer"
                  >
                    {name}
                  </button>
                )
              )}
            </div>
          </SheetContent>
        </Sheet>

        {/* Scrollable Locked PO Receipt Modal */}
        <Dialog open={receiptOpen} onOpenChange={setReceiptOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Locked PO Receipt</DialogTitle>
              <DialogDescription>
                PO-KM-2026-0086 locked for {selected.title} (SYNTHETIC DEMO DATA)
              </DialogDescription>
            </DialogHeader>
            <div className="mt-4 space-y-3 text-sm">
              <div className="rounded-[14px] bg-[var(--bg-bento)] p-4 space-y-2 font-mono-num text-xs">
                <div className="flex justify-between">
                  <span>Strategy</span>
                  <span>{selected.title}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total</span>
                  <span className="font-bold">{formatIDR(selected.total)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Payment</span>
                  <span>COD on Weigh-In</span>
                </div>
              </div>
              <Button className="w-full" onClick={() => setReceiptOpen(false)}>
                Done
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AppShell>
  );
}
