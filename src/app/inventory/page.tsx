"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { Progress } from "@/components/ui/Progress";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/Dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table";
import { useStore } from "@/lib/store";
import { useToast } from "@/components/ui/Toast";
import { daysLeft, formatIDR, formatQty } from "@/lib/format";

export default function InventoryPage() {
  const { state, dispatch } = useStore();
  const toast = useToast();
  const [filter, setFilter] = useState<"all" | "low" | "ok">("all");
  const [activeUseCode, setActiveUseCode] = useState<string | null>(null);
  const [useQty, setUseQty] = useState("1");
  const [addOpen, setAddOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newUnit, setNewUnit] = useState("kg");
  const [newStock, setNewStock] = useState("10");
  const [newCeiling, setNewCeiling] = useState("15000");

  const filtered = useMemo(() => {
    return state.inventory.filter((item) => {
      const isLow = daysLeft(item.stock, item.burn) <= state.alertBuffer;
      if (filter === "low") return isLow;
      if (filter === "ok") return !isLow;
      return true;
    });
  }, [state.inventory, state.alertBuffer, filter]);

  const handleUseStock = (code: string, unit: string) => {
    const qty = Number(useQty);
    if (!Number.isFinite(qty) || qty <= 0) {
      toast("Enter a positive quantity", "error");
      return;
    }
    dispatch({ type: "USE_STOCK", code, qty });
    toast(`Logged -${qty} ${unit} used`, "success");
    setActiveUseCode(null);
    setUseQty("1");
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) {
      toast("Enter a commodity name", "error");
      return;
    }
    const stockNum = Math.max(0, Number(newStock) || 0);
    const ceilNum = Math.max(1000, Number(newCeiling) || 15000);
    dispatch({
      type: "ADD_INVENTORY_ITEM",
      item: {
        code: newName.trim().toUpperCase().replace(/[^A-Z0-9]+/g, "_"),
        name: newName.trim(),
        unit: newUnit.trim() || "kg",
        stock: stockNum,
        par: Math.max(stockNum, 10),
        burn: 2,
        lastPaid: ceilNum - 300,
        avg: ceilNum - 200,
        ceiling: ceilNum,
        ceilingType: "HAP",
      },
    });
    toast(`Added ${newName.trim()}`, "success");
    setNewName("");
    setAddOpen(false);
  };

  return (
    <AppShell title="Bahan Baku">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-full bg-[var(--bg-surface)] p-1 border border-[var(--border-hairline)]">
            {[
              { id: "all", label: "All" },
              { id: "low", label: "Low Stock" },
              { id: "ok", label: "Healthy" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as "all" | "low" | "ok")}
                className={`rounded-full px-4 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
                  filter === tab.id
                    ? "bg-[var(--bg-recessed)] text-[var(--ink-primary)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <Dialog open={addOpen} onOpenChange={setAddOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4" strokeWidth={1.75} />
                Add Bahan Baku
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Bahan Baku</DialogTitle>
                <DialogDescription>
                  Add a commodity to Warung Mbak Sari pantry tracking.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddItem} className="mt-4 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium text-[var(--ink-secondary)]">
                    Commodity Name
                  </label>
                  <Input
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Tepung Terigu Segitiga"
                  />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-[var(--ink-secondary)]">Unit</label>
                    <Input value={newUnit} onChange={(e) => setNewUnit(e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-[var(--ink-secondary)]">Stock</label>
                    <Input type="number" value={newStock} onChange={(e) => setNewStock(e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[13px] font-medium text-[var(--ink-secondary)]">HAP (Rp)</label>
                    <Input type="number" value={newCeiling} onChange={(e) => setNewCeiling(e.target.value)} />
                  </div>
                </div>
                <Button type="submit" className="w-full">
                  Save Commodity
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Desktop 7-col Table */}
        <Card className="hidden md:block">
          <CardContent className="p-0 sm:p-0 lg:p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Commodity</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Par</TableHead>
                  <TableHead>Days Left</TableHead>
                  <TableHead>Last Paid</TableHead>
                  <TableHead>Ceiling</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((item) => {
                  const dl = daysLeft(item.stock, item.burn);
                  const isLow = dl <= state.alertBuffer;
                  const isEditing = activeUseCode === item.code;

                  return (
                    <TableRow key={item.code}>
                      <TableCell>
                        <Link
                          href={`/inventory/${item.code}`}
                          className="font-semibold text-[var(--ink-primary)] hover:underline"
                        >
                          {item.name}
                        </Link>
                      </TableCell>
                      <TableCell className="font-mono">
                        {formatQty(item.stock)} {item.unit}
                      </TableCell>
                      <TableCell className="font-mono text-[var(--ink-muted)]">
                        {formatQty(item.par)} {item.unit}
                      </TableCell>
                      <TableCell>
                        <Badge variant={isLow ? "amber" : "olive"}>
                          <span className="font-mono">{dl.toFixed(1)}d</span>
                        </Badge>
                      </TableCell>
                      <TableCell className="font-mono">{formatIDR(item.lastPaid)}</TableCell>
                      <TableCell className="font-mono text-[var(--ink-secondary)]">
                        {formatIDR(item.ceiling)} ({item.ceilingType})
                      </TableCell>
                      <TableCell className="text-right">
                        {isEditing ? (
                          <div className="inline-flex items-center gap-2">
                            <Input
                              type="number"
                              min="0.5"
                              step="0.5"
                              value={useQty}
                              onChange={(e) => setUseQty(e.target.value)}
                              className="w-20 h-8 text-xs"
                              aria-label="Quantity used"
                            />
                            <Button size="sm" onClick={() => handleUseStock(item.code, item.unit)}>
                              Save
                            </Button>
                            <Button size="sm" variant="ghost" onClick={() => setActiveUseCode(null)}>
                              Cancel
                            </Button>
                          </div>
                        ) : (
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => {
                              setActiveUseCode(item.code);
                              setUseQty("1");
                            }}
                          >
                            <Minus className="h-3.5 w-3.5" />
                            Used
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Mobile Stacked Luma Cards */}
        <div className="grid grid-cols-1 gap-3 md:hidden">
          {filtered.map((item) => {
            const dl = daysLeft(item.stock, item.burn);
            const isLow = dl <= state.alertBuffer;
            const pct = Math.min(100, Math.round((item.stock / item.par) * 100));
            const isEditing = activeUseCode === item.code;
            const delta = item.lastPaid - item.ceiling;

            return (
              <Card key={item.code} className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    href={`/inventory/${item.code}`}
                    className="font-heading text-[16px] font-semibold text-[var(--ink-primary)]"
                  >
                    {item.name}
                  </Link>
                  <Badge variant={isLow ? "amber" : "olive"}>{isLow ? "Low Stock" : "Healthy"}</Badge>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-[12px]">
                    <span className="font-mono font-semibold">
                      {formatQty(item.stock)} / {formatQty(item.par)} {item.unit}
                    </span>
                    <span className="font-mono text-[var(--ink-muted)]">{dl.toFixed(1)}d left</span>
                  </div>
                  <Progress value={pct} size="sm" variant={isLow ? "amber" : "olive"} />
                </div>

                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-mono font-semibold">{formatIDR(item.lastPaid)}</span>
                  <span
                    className={`font-mono ${
                      delta > 0 ? "text-[var(--berry-text)]" : "text-[var(--olive-text)]"
                    }`}
                  >
                    {delta > 0 ? `+${formatIDR(delta)}` : formatIDR(delta)} vs {item.ceilingType}
                  </span>
                </div>

                {isEditing ? (
                  <div className="flex items-center gap-2 pt-1">
                    <Input
                      type="number"
                      min="0.5"
                      step="0.5"
                      value={useQty}
                      onChange={(e) => setUseQty(e.target.value)}
                      className="flex-1"
                    />
                    <Button size="sm" onClick={() => handleUseStock(item.code, item.unit)}>
                      Save
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => setActiveUseCode(null)}>
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <Button
                      variant="secondary"
                      className="min-h-[44px]"
                      onClick={() => {
                        setActiveUseCode(item.code);
                        setUseQty("1");
                      }}
                    >
                      <Minus className="h-3.5 w-3.5" />
                      Used
                    </Button>
                    <Link href="/sourcing" className="block">
                      <Button variant="outline" className="w-full min-h-[44px]">
                        <Plus className="h-3.5 w-3.5" />
                        Restock
                      </Button>
                    </Link>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
