"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from "recharts";
import { ArrowLeft, CircleAlert } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useStore } from "@/lib/store";
import { daysLeft, formatIDR, formatQty } from "@/lib/format";

function InventoryDetailContent() {
  const params = useParams<{ itemCode: string }>();
  const itemCode = params.itemCode;
  const { state } = useStore();
  const item = state.inventory.find((i) => i.code === itemCode);

  if (!item) {
    return (
      <AppShell title="Item tidak ditemukan">
        <div className="mx-auto max-w-[520px] py-10">
          <Card className="p-6 text-center">
            <CircleAlert className="mx-auto h-8 w-8 text-[var(--amber-text)]" />
            <h1 className="mt-3 font-heading text-[20px] font-bold">Bahan baku tidak ditemukan</h1>
            <p className="mt-1 text-[13px] text-[var(--ink-muted)]">
              Kode {itemCode} tidak ada dalam data lokal Kemas.
            </p>
            <Link href="/inventory" className="mt-4 inline-flex">
              <Button>Back to Bahan Baku</Button>
            </Link>
          </Card>
        </div>
      </AppShell>
    );
  }

  const priceHistory = [
    { week: "W1", price: Math.round(item.avg * 0.99) },
    { week: "W2", price: item.avg },
    { week: "W3", price: Math.round(item.avg * 1.01) },
    { week: "Now", price: item.lastPaid },
  ];

  const dl = daysLeft(item.stock, item.burn);

  return (
    <AppShell title={item.name}>
      <div className="space-y-5">
        <Link href="/inventory" className="inline-flex">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            Back to Bahan Baku
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <Card className="lg:col-span-4 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <Badge variant={dl <= state.alertBuffer ? "amber" : "olive"}>
                <span className="font-mono">{dl.toFixed(1)}d</span> left
              </Badge>
              <span className="font-mono text-[12px] text-[var(--ink-muted)]">{item.code}</span>
            </div>
            <div>
              <h2 className="font-heading text-[20px] font-bold">{item.name}</h2>
              <p className="text-[13px] text-[var(--ink-secondary)] mt-1">
                Par: <span className="font-mono">{item.par} {item.unit}</span> · Burn:{" "}
                <span className="font-mono">{item.burn} {item.unit}/d</span>
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[var(--border-hairline)]">
              <div>
                <p className="text-[12px] text-[var(--ink-muted)]">Current Stock</p>
                <p className="font-mono text-[18px] font-bold">
                  {formatQty(item.stock)} {item.unit}
                </p>
              </div>
              <div>
                <p className="text-[12px] text-[var(--ink-muted)]">{item.ceilingType} Ceiling</p>
                <p className="font-mono text-[18px] font-bold">{formatIDR(item.ceiling)}</p>
              </div>
            </div>
          </Card>

          <Card className="lg:col-span-8 min-w-0">
            <CardHeader>
              <CardTitle>Cost vs. {item.ceilingType} Ceiling</CardTitle>
              <CardDescription>Indigo price trend against dashed regional cap</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[240px] w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={priceHistory} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                    <CartesianGrid
                      stroke="var(--border-hairline)"
                      strokeDasharray="4 4"
                      vertical={false}
                    />
                    <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: "var(--ink-muted)", fontSize: 11 }} />
                    <YAxis
                      domain={["auto", "auto"]}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `Rp${Math.round(v / 1000)}k`}
                      tick={{ fill: "var(--ink-muted)", fontSize: 11 }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--border-hairline)",
                        borderRadius: "12px",
                        fontSize: "12px",
                        boxShadow: "var(--shadow-card)",
                      }}
                      formatter={(v) => [formatIDR(Number(v)), "Price"]}
                    />
                    <ReferenceLine
                      y={item.ceiling}
                      stroke="var(--berry-text)"
                      strokeDasharray="4 4"
                      label={{ value: item.ceilingType, fill: "var(--berry-text)", fontSize: 11 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="price"
                      stroke="var(--indigo-fill)"
                      strokeWidth={2}
                      dot={{ r: 4, fill: "var(--indigo-fill)" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

export default function InventoryDetailPage() {
  return (
    <Suspense fallback={null}>
      <InventoryDetailContent />
    </Suspense>
  );
}
