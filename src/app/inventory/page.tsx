"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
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
  const [activeUseCode, setActiveUseCode] = useState<string | null>(null);
  const [useQty, setUseQty] = useState("1");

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

  return (
    <AppShell title="Bahan Baku">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold">Daily Pantry Ledger</h2>
            <p className="text-sm text-[var(--ink-secondary)]">
              Track stock against regional HET/HAP ceilings and log daily usage.
            </p>
          </div>
          <Link href="/sourcing">
            <Button size="sm">
              <Plus className="h-4 w-4" />
              Restock Low Items
            </Button>
          </Link>
        </div>

        {/* Desktop Table */}
        <Card className="hidden md:block">
          <CardContent className="p-0 sm:p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Commodity</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Days Left</TableHead>
                  <TableHead>Last Paid</TableHead>
                  <TableHead>Ceiling</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {state.inventory.map((item) => {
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
                      <TableCell className="font-mono-num">
                        {formatQty(item.stock)} {item.unit}
                      </TableCell>
                      <TableCell>
                        <Badge variant={isLow ? "amber" : "olive"}>
                          {dl.toFixed(1)}d
                        </Badge>
                      </TableCell>
                      <TableCell className="font-mono-num">{formatIDR(item.lastPaid)}</TableCell>
                      <TableCell className="font-mono-num text-[var(--ink-secondary)]">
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
                              className="w-20 min-h-[36px] text-xs"
                              aria-label="Quantity used"
                            />
                            <Button size="sm" onClick={() => handleUseStock(item.code, item.unit)}>
                              Save
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => setActiveUseCode(null)}
                            >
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

        {/* Mobile Stacked Cards */}
        <div className="grid grid-cols-1 gap-3 md:hidden">
          {state.inventory.map((item) => {
            const dl = daysLeft(item.stock, item.burn);
            const isLow = dl <= state.alertBuffer;
            const isEditing = activeUseCode === item.code;

            return (
              <Card key={item.code} className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    href={`/inventory/${item.code}`}
                    className="font-display text-base font-bold text-[var(--ink-primary)]"
                  >
                    {item.name}
                  </Link>
                  <Badge variant={isLow ? "amber" : "olive"}>{dl.toFixed(1)}d left</Badge>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-[var(--ink-muted)] block">Stock</span>
                    <span className="font-mono-num font-semibold">
                      {formatQty(item.stock)} {item.unit}
                    </span>
                  </div>
                  <div>
                    <span className="text-[var(--ink-muted)] block">Last Paid</span>
                    <span className="font-mono-num font-semibold">{formatIDR(item.lastPaid)}</span>
                  </div>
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
                  <Button
                    size="sm"
                    variant="secondary"
                    className="w-full"
                    onClick={() => {
                      setActiveUseCode(item.code);
                      setUseQty("1");
                    }}
                  >
                    <Minus className="h-3.5 w-3.5" />
                    Log Used
                  </Button>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
