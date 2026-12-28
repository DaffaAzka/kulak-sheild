"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  ArrowRight,
  FileScan,
  PackageCheck,
  ShieldAlert,
  Truck,
  AlertTriangle,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { Slider } from "@/components/ui/Slider";
import { useStore } from "@/lib/store";
import { daysLeft, formatIDR } from "@/lib/format";

const spendData = [
  { day: "Mon", spend: 420000 },
  { day: "Tue", spend: 580000 },
  { day: "Wed", spend: 310000 },
  { day: "Thu", spend: 640000 },
  { day: "Fri", spend: 490000 },
  { day: "Sat", spend: 635000 },
];

export default function OverviewPage() {
  const router = useRouter();
  const { state } = useStore();
  const [budget, setBudget] = useState([1200000]);

  const lowStockItems = useMemo(
    () =>
      state.inventory.filter(
        (item) => daysLeft(item.stock, item.burn) <= state.alertBuffer
      ),
    [state.inventory, state.alertBuffer]
  );

  const healthyCount = state.inventory.length - lowStockItems.length;
  const healthPct = Math.round((healthyCount / Math.max(1, state.inventory.length)) * 100);
  const estSavings = Math.round(budget[0] * 0.068);

  return (
    <AppShell title="Overview">
      <div className="luma-mat p-4 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-4 sm:gap-5">
          {/* 1. Indigo BarChart card: Restock Spend */}
          <Card className="xl:col-span-7 flex flex-col justify-between min-w-0">
            <CardHeader className="flex flex-row items-start justify-between gap-4">
              <div>
                <CardTitle>Restock Spend</CardTitle>
                <CardDescription>Weekly bahan pokok outflow (Banyumas demo)</CardDescription>
              </div>
              <Badge variant="indigo">6-Day Trend</Badge>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="h-[210px] w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={spendData} margin={{ top: 6, right: 6, left: -18, bottom: 0 }}>
                    <XAxis
                      dataKey="day"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "var(--ink-muted)", fontSize: 12 }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                      tick={{ fill: "var(--ink-muted)", fontSize: 11 }}
                    />
                    <Tooltip
                      cursor={{ fill: "var(--bg-hover)" }}
                      contentStyle={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--border-hairline)",
                        borderRadius: "12px",
                        fontSize: "12px",
                      }}
                      formatter={(val) => [formatIDR(Number(val)), "Spend"]}
                    />
                    <Bar dataKey="spend" fill="var(--indigo)" radius={[8, 8, 8, 8]} maxBarSize={34} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-[var(--border-hairline)] pt-4 items-center">
                <div>
                  <p className="text-xs text-[var(--ink-muted)]">6-Day Total</p>
                  <p className="font-mono-num text-lg font-bold text-[var(--ink-primary)]">
                    {formatIDR(3075000)}
                  </p>
                </div>
                <div className="sm:text-right">
                  <Link href="/sourcing">
                    <Button size="sm">
                      Run Sourcing Mandate
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 2. Thick-bar Pantry Health & Reorder progress card */}
          <Card className="xl:col-span-5 flex flex-col justify-between min-w-0">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>Pantry Health &amp; Reorder</CardTitle>
                <Badge variant={lowStockItems.length > 0 ? "amber" : "olive"}>
                  {lowStockItems.length} Need Reorder
                </Badge>
              </div>
              <CardDescription>
                Buffer threshold: {state.alertBuffer} days of daily warung burn
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[var(--ink-secondary)]">Overall Stock Readiness</span>
                  <span className="font-mono-num text-[var(--ink-primary)]">{healthPct}%</span>
                </div>
                <Progress value={healthPct} variant={healthPct >= 70 ? "olive" : "amber"} />
              </div>

              <div className="divide-y divide-[var(--border-row)]">
                {lowStockItems.slice(0, 3).map((item) => {
                  const dl = daysLeft(item.stock, item.burn);
                  return (
                    <div key={item.code} className="flex items-center justify-between gap-2 py-2.5">
                      <div className="min-w-0">
                        <Link
                          href={`/inventory/${item.code}`}
                          className="text-sm font-semibold text-[var(--ink-primary)] hover:underline truncate block"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-[var(--ink-muted)]">
                          {item.stock} {item.unit} left · {dl.toFixed(1)} days
                        </p>
                      </div>
                      <Badge variant="amber">Low</Badge>
                    </div>
                  );
                })}
              </div>

              <Link href="/inventory" className="block">
                <Button variant="secondary" className="w-full" size="sm">
                  Open Bahan Baku Ledger
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* 3. Interactive Quick Restock Estimator */}
          <Card className="xl:col-span-5 min-w-0">
            <CardHeader>
              <CardTitle>Quick Restock Estimator</CardTitle>
              <CardDescription>Slide morning budget to preview safe split savings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[var(--ink-secondary)]">Mandate Budget</span>
                <span className="font-mono-num text-base font-bold text-[var(--ink-primary)]">
                  {formatIDR(budget[0])}
                </span>
              </div>
              <Slider
                value={budget}
                onValueChange={setBudget}
                min={500000}
                max={3000000}
                step={50000}
                aria-label="Restock budget"
              />
              <div className="rounded-[14px] bg-[var(--bg-bento)] p-3.5 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--ink-secondary)]">Estimated Split Savings (6.8%)</span>
                  <span className="font-mono-num font-semibold text-[var(--olive-text)]">
                    {formatIDR(estSavings)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--ink-secondary)]">Recommended Split</span>
                  <span className="font-semibold text-[var(--ink-primary)]">
                    2 Green Vendors (COD)
                  </span>
                </div>
              </div>
              <Button className="w-full" onClick={() => router.push("/sourcing")}>
                Build Mandate with {formatIDR(budget[0])}
              </Button>
            </CardContent>
          </Card>

          {/* 4. Scan Nota / Evidence + clickable logistics alerts */}
          <Card className="xl:col-span-7 min-w-0">
            <CardHeader>
              <CardTitle>Scan Nota &amp; Logistics Alerts</CardTitle>
              <CardDescription>Active investigations and receiving checks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link
                  href="/sourcing/investigations/inv-amanah-01"
                  className="flex items-start gap-3 rounded-[16px] border border-[var(--berry-border)] bg-[var(--berry-soft)] p-4 hover:brightness-95 transition-all"
                >
                  <FileScan className="h-5 w-5 text-[var(--berry-text)] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[var(--ink-primary)]">Nota X-Ray &amp; 2-Hop</p>
                    <p className="text-xs text-[var(--berry-text)] mt-0.5">
                      CV Amanah Murah flagged (Risk 94)
                    </p>
                  </div>
                </Link>

                <Link
                  href="/orders/PO-KM-2026-0084"
                  className="flex items-start gap-3 rounded-[16px] border border-[var(--amber-border)] bg-[var(--amber-soft)] p-4 hover:brightness-95 transition-all"
                >
                  <AlertTriangle className="h-5 w-5 text-[var(--amber-text)] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[var(--ink-primary)]">Pending Weigh-In</p>
                    <p className="text-xs text-[var(--amber-text)] mt-0.5">
                      PO-KM-2026-0084 · Depot Sriwijaya
                    </p>
                  </div>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* 5. Recent Activity & Movements borderless icon-tile ledger list */}
          <Card className="xl:col-span-12 min-w-0">
            <CardHeader>
              <CardTitle>Recent Activity &amp; Movements</CardTitle>
              <CardDescription>Latest pantry logs, fraud blocks, and resi updates</CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-[var(--border-row)]">
              {[
                {
                  icon: ShieldAlert,
                  tile: "bg-[var(--berry-soft)] text-[var(--berry-text)]",
                  title: "Quarantined CV Amanah Murah (2-hop WA ring)",
                  time: "Today, 07:45 WIB",
                  amount: "Blocked",
                },
                {
                  icon: Truck,
                  tile: "bg-[var(--amber-soft)] text-[var(--amber-text)]",
                  title: "PO-KM-2026-0084 arrived at Purwokerto Timur",
                  time: "Today, 06:30 WIB",
                  amount: formatIDR(635000),
                },
                {
                  icon: PackageCheck,
                  tile: "bg-[var(--olive-soft)] text-[var(--olive-text)]",
                  title: "Completed PO-KM-2026-0081 (UD Makmur)",
                  time: "21 Des 2026",
                  amount: formatIDR(623100),
                },
              ].map((row) => {
                const Icon = row.icon;
                return (
                  <div key={row.title} className="flex items-center justify-between gap-3 py-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[11px] ${row.tile}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[var(--ink-primary)] truncate">
                          {row.title}
                        </p>
                        <p className="text-xs text-[var(--ink-muted)]">{row.time}</p>
                      </div>
                    </div>
                    <span className="font-mono-num text-xs font-semibold text-[var(--ink-primary)] shrink-0">
                      {row.amount}
                    </span>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
