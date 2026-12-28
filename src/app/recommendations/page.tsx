"use client";

import React, { useState } from "react";
import { CheckCircle2, Lock, RefreshCw } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/Dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/Sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table";
import { formatIDR } from "@/lib/format";
import { useStore } from "@/lib/store";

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
  const { dispatch } = useStore();
  const [selectedId, setSelectedId] = useState("split");
  const [smartSub, setSmartSub] = useState(true);
  const [swapOpen, setSwapOpen] = useState(false);
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState("Depot Sriwijaya");

  const selected = strategies.find((s) => s.id === selectedId) ?? strategies[0];

  const approveAndLock = () => {
    dispatch({
      type: "ADD_ORDER",
      order: {
        id: "PO-KM-2026-0086",
        date: "28 Des 2026",
        supplier: selectedSupplier,
        status: "Pending Weigh-In",
        total: selected.total,
        resi: "KM-TRK-0086",
        logistic: "HUMAN APPROVED",
      },
    });
    dispatch({
      type: "ADD_WATCHLIST",
      entry: {
        key: "DP_100 Promo · 0895-xxxx-9912",
        type: "Phone/WA",
        hops: 2,
        reporter: "Warung Mbak Sari",
        reason: "Trap blocked during approved sourcing split",
        status: "LOCAL QUARANTINE",
        date: "28 Des 2026",
      },
    });
    setReceiptOpen(true);
  };

  return (
    <AppShell title="Recommendations">
      <div className="space-y-5 pb-28">
        {/* Context strip */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-[24px] font-bold leading-[1.25] tracking-[-0.025em]">
              Safe Split Strategies
            </h2>
            <p className="text-[13px] text-[var(--ink-secondary)]">
              Compare verified Banyumas bundles before locking your Purchase Order.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSmartSub((v) => !v)}
            className={`rounded-full border px-4 py-2 text-[12px] font-semibold cursor-pointer ${
              smartSub
                ? "border-[var(--olive-border)] bg-[var(--olive-soft)] text-[var(--olive-text)]"
                : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]"
            }`}
          >
            Smart Substitute: {smartSub ? "ON" : "OFF"}
          </button>
        </div>

        {/* 3 equal-height Luma strategy cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 items-stretch">
          {strategies.map((strat) => {
            const active = strat.id === selectedId;
            return (
              <Card
                key={strat.id}
                className={`p-5 sm:p-6 flex flex-col justify-between gap-4 cursor-pointer transition-all ${
                  active ? "ring-2 ring-[var(--amber-cta)]" : ""
                }`}
                onClick={() => setSelectedId(strat.id)}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={strat.badgeVariant}>{strat.badge}</Badge>
                    {active && <CheckCircle2 className="h-5 w-5 text-[var(--amber-cta)]" strokeWidth={2} />}
                  </div>
                  <h3 className="font-heading text-[16px] font-semibold">{strat.title}</h3>
                  <p className="font-mono text-[24px] font-bold text-[var(--ink-primary)]">
                    {formatIDR(strat.total)}
                  </p>
                  <p className="font-mono text-[12px] text-[var(--olive-text)] font-semibold">
                    Saves {formatIDR(strat.savings)} vs. HET/HAP
                  </p>
                  <ul className="space-y-1 text-[13px] text-[var(--ink-secondary)] pt-2 border-t border-[var(--row-divider)]">
                    {strat.vendors.map((v) => (
                      <li key={v}>{v}</li>
                    ))}
                  </ul>
                </div>

                <Button
                  variant="secondary"
                  size="sm"
                  className="mt-auto w-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSwapOpen(true);
                  }}
                >
                  <RefreshCw className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Swap Supplier
                </Button>
              </Card>
            );
          })}
        </div>

        {/* Substitution Banner + Line-Item Breakdown */}
        <Card variant="callout" tone="olive" className="p-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[13px] font-medium text-[var(--ink-primary)]">
            Smart Substitute active: {smartSub ? "Beras Bulog SPHP matched under Rp 12.500 HET" : "Manual SKU lock"}
          </p>
          <span className="font-mono text-[12px] font-semibold text-[var(--olive-text)]">
            0 DP_100 Vendors
          </span>
        </Card>

        <Card className="p-0 overflow-x-clip">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Commodity</TableHead>
                <TableHead>Qty</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead className="text-right">Subtotal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-semibold">Beras Medium Bulog SPHP</TableCell>
                <TableCell className="font-mono">20 kg</TableCell>
                <TableCell>Depot Sriwijaya</TableCell>
                <TableCell className="text-right font-mono">{formatIDR(248000)}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-semibold">Minyak Goreng MINYAKITA</TableCell>
                <TableCell className="font-mono">10 L</TableCell>
                <TableCell>UD Makmur</TableCell>
                <TableCell className="text-right font-mono">{formatIDR(154000)}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-semibold">Gula Pasir Curah</TableCell>
                <TableCell className="font-mono">6 kg</TableCell>
                <TableCell>Depot Sriwijaya</TableCell>
                <TableCell className="text-right font-mono">{formatIDR(101500)}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Card>

        {/* Sticky HITL Gate #2 bar at bottom-[96px] md:bottom-4 */}
        <div className="fixed bottom-[96px] md:bottom-4 inset-x-4 md:left-[260px] md:right-6 z-30">
          <Card className="mx-auto max-w-5xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-2 border-[var(--amber-cta)] shadow-[var(--shadow-float)]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-[var(--amber-text)]">
                HITL Gate #2 · Human Approval Required
              </p>
              <p className="text-[13px] font-semibold">
                {selected.title} · <span className="font-mono">{formatIDR(selected.total)}</span>
              </p>
            </div>
            <Button size="md" onClick={approveAndLock}>
              <Lock className="h-4 w-4" strokeWidth={1.75} />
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
                    onClick={() => {
                      setSelectedSupplier(name.split(" (")[0]);
                      setSwapOpen(false);
                    }}
                    className="w-full text-left rounded-[12px] border border-[var(--border-hairline)] p-3.5 text-[13px] font-medium hover:bg-[var(--bg-recessed)] cursor-pointer"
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
            <div className="mt-4 space-y-4">
              <Card variant="well" className="p-4 space-y-2 font-mono text-[12px]">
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
                <div className="flex justify-between">
                  <span>Supplier</span>
                  <span>{selectedSupplier}</span>
                </div>
              </Card>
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
