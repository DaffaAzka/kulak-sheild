"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from "recharts";
import { ArrowLeft } from "lucide-react";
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
  const item = state.inventory.find((i) => i.code === itemCode) ?? state.inventory[0];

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
            <ArrowLeft className="h-4 w-4" />
            Back to Bahan Baku
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <Card className="lg:col-span-4 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <Badge variant={dl <= state.alertBuffer ? "amber" : "olive"}>
                {dl.toFixed(1)} days left
              </Badge>
              <span className="font-mono-num text-xs text-[var(--ink-muted)]">{item.code}</span>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold">{item.name}</h2>
              <p className="text-sm text-[var(--ink-secondary)] mt-1">
                Par target: {item.par} {item.unit} · Daily burn: {item.burn} {item.unit}/day
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[var(--border-hairline)]">
              <div>
                <p className="text-xs text-[var(--ink-muted)]">Current Stock</p>
                <p className="font-mono-num text-lg font-bold">
                  {formatQty(item.stock)} {item.unit}
                </p>
              </div>
              <div>
                <p className="text-xs text-[var(--ink-muted)]">{item.ceilingType} Ceiling</p>
                <p className="font-mono-num text-lg font-bold">{formatIDR(item.ceiling)}</p>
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
                    <XAxis dataKey="week" axisLine={false} tickLine={false} />
                    <YAxis
                      domain={["auto", "auto"]}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                    />
                    <Tooltip formatter={(v) => [formatIDR(Number(v)), "Price"]} />
                    <ReferenceLine
                      y={item.ceiling}
                      stroke="var(--berry)"
                      strokeDasharray="4 4"
                      label={{ value: item.ceilingType, fill: "var(--berry-text)", fontSize: 11 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="price"
                      stroke="var(--indigo)"
                      strokeWidth={3}
                      dot={{ r: 4, fill: "var(--indigo)" }}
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
