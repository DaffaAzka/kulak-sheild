"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  AlertTriangle,
  FileScan,
  PackageCheck,
  ShieldAlert,
  Truck,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";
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
  const [selectedCommodity, setSelectedCommodity] = useState("BERAS_SPHP");

  const lowStockItems = useMemo(
    () =>
      state.inventory.filter(
        (item) => daysLeft(item.stock, item.burn) <= state.alertBuffer
      ),
    [state.inventory, state.alertBuffer]
  );

  const pantryPreview = useMemo(
    () =>
      [...state.inventory]
        .sort((a, b) => daysLeft(a.stock, a.burn) - daysLeft(b.stock, b.burn))
        .slice(0, 4),
    [state.inventory]
  );

  const estCost = Math.round(budget[0] * 0.988);

  return (
    <AppShell title="Overview">
      <div className="space-y-5">
        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 min-w-0">
            <h2 className="font-heading text-[24px] font-bold leading-[1.25] tracking-[-0.025em]">
              Morning Supply Desk
            </h2>
            <Badge variant="olive">{state.kecamatan}</Badge>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link href="/inventory">
              <Button variant="secondary">Log Stock Used</Button>
            </Link>
            <Link href="/sourcing">
              <Button>Auto-Source Low Stock ({lowStockItems.length})</Button>
            </Link>
          </div>
        </div>

        {/* Row 1: 3 Equal 4-col Bento Cards directly on --bg-bento */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-4 lg:gap-5">
          {/* Card 1: Spend & Savings Chart */}
          <Card className="xl:col-span-4 flex flex-col justify-between min-w-0">
            <CardHeader className="flex flex-row items-start justify-between gap-3">
              <div>
                <CardTitle>Spend &amp; Savings</CardTitle>
                <CardDescription>6-day outflow (Data contoh Banyumas)</CardDescription>
              </div>
              <Badge variant="indigo">Weekly</Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="h-[220px] w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={spendData} margin={{ top: 6, right: 6, left: -12, bottom: 0 }}>
                    <CartesianGrid
                      stroke="var(--border-hairline)"
                      strokeDasharray="4 4"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="day"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "var(--ink-muted)", fontSize: 11 }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `Rp${Math.round(v / 1000)}k`}
                      tick={{ fill: "var(--ink-muted)", fontSize: 11 }}
                    />
                    <Tooltip
                      cursor={{ fill: "var(--bg-recessed)" }}
                      contentStyle={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--border-hairline)",
                        borderRadius: "12px",
                        fontSize: "12px",
                        boxShadow: "var(--shadow-card)",
                      }}
                      formatter={(val) => [formatIDR(Number(val)), "Spend"]}
                    />
                    <Bar dataKey="spend" fill="var(--indigo-fill)" radius={[8, 8, 8, 8]} maxBarSize={28} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-[var(--border-hairline)] pt-3">
                <div>
                  <p className="text-[12px] text-[var(--ink-muted)]">Saved vs HET</p>
                  <p className="font-mono text-[13px] font-semibold text-[var(--olive-text)]">
                    {formatIDR(142500)}
                  </p>
                </div>
                <div>
                  <p className="text-[12px] text-[var(--ink-muted)]">Blocked Trap</p>
                  <p className="font-mono text-[13px] font-semibold text-[var(--berry-text)]">
                    {formatIDR(1850000)}
                  </p>
                </div>
              </div>

              <Link href="/sourcing" className="block">
                <Button variant="outline" className="w-full" size="sm">
                  View Sourcing Audit
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Card 2: Pantry Health Progress */}
          <Card className="xl:col-span-4 flex flex-col justify-between min-w-0">
            <CardHeader className="flex flex-row items-start justify-between gap-3">
              <div>
                <p className="font-heading text-[28px] font-bold leading-[1.1] tracking-[-0.025em]">
                  {lowStockItems.length} Items Low
                </p>
                <CardDescription className="mt-1">
                  Buffer threshold: {state.alertBuffer} days
                </CardDescription>
              </div>
              <Link href="/recommendations">
                <Button variant="secondary" size="sm">
                  Restock All
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-3.5">
              {pantryPreview.map((item) => {
                const dl = daysLeft(item.stock, item.burn);
                const pct = Math.min(100, Math.round((item.stock / item.par) * 100));
                const variant = dl <= 1.2 ? "berry" : dl <= state.alertBuffer ? "amber" : "olive";
                return (
                  <div key={item.code} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[13px]">
                      <Link
                        href={`/inventory/${item.code}`}
                        className="font-medium text-[var(--ink-primary)] hover:underline truncate"
                      >
                        {item.name}
                      </Link>
                      <span className="font-mono text-[12px] text-[var(--ink-muted)] shrink-0">
                        {dl.toFixed(1)}d
                      </span>
                    </div>
                    <Progress value={pct} variant={variant} />
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Card 3: Quick Restock Estimator */}
          <Card className="xl:col-span-4 flex flex-col justify-between min-w-0">
            <CardHeader>
              <CardTitle>Quick Restock Estimator</CardTitle>
              <CardDescription>Simulate a morning split mandate</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[13px] font-medium text-[var(--ink-secondary)]">
                  Anchor Commodity
                </label>
                <Select value={selectedCommodity} onValueChange={setSelectedCommodity}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {state.inventory.map((item) => (
                      <SelectItem key={item.code} value={item.code}>
                        {item.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="font-medium text-[var(--ink-secondary)]">Budget Cap</span>
                  <span className="font-mono font-semibold text-[var(--ink-primary)]">
                    {formatIDR(budget[0])}
                  </span>
                </div>
                <Slider
                  value={budget}
                  onValueChange={setBudget}
                  min={500000}
                  max={2500000}
                  step={50000}
                  aria-label="Restock budget cap"
                />
              </div>

              <Card variant="well" className="p-3.5 flex items-center justify-between gap-2">
                <span className="text-[12px] text-[var(--ink-secondary)]">Estimated Split</span>
                <span className="font-mono text-[13px] font-semibold text-[var(--ink-primary)]">
                  Est. {formatIDR(estCost)}
                </span>
              </Card>

              <Button variant="outline" className="w-full" onClick={() => router.push("/sourcing")}>
                Run Safe Sourcing
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Row 2: 5 / 7 Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5">
          {/* Card 4: Evidence & Active Alerts */}
          <Card className="lg:col-span-5 min-w-0">
            <CardHeader>
              <CardTitle>Evidence &amp; Active Alerts</CardTitle>
              <CardDescription>Quick nota scan and open logistics checks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link
                href="/sourcing/investigations/inv-amanah-01"
                className="flex items-center gap-3 rounded-[12px] bg-[var(--bg-recessed)] p-3.5 hover:bg-[var(--border-hairline)] transition-colors"
              >
                <span className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[11px] bg-[var(--berry-soft)] text-[var(--berry-text)]">
                  <FileScan className="h-[18px] w-[18px]" strokeWidth={1.75} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold truncate">Scan Nota &amp; 2-Hop X-Ray</p>
                  <p className="text-[12px] text-[var(--ink-muted)] truncate">
                    CV Amanah Murah flagged (Risk 94)
                  </p>
                </div>
              </Link>

              <div className="divide-y divide-[var(--row-divider)]">
                <Link
                  href="/orders/PO-KM-2026-0084"
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[11px] bg-[var(--amber-soft)] text-[var(--amber-text)]">
                      <AlertTriangle className="h-[18px] w-[18px]" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold truncate">PO-KM-2026-0084 Weigh-In</p>
                      <p className="text-[12px] text-[var(--ink-muted)] truncate">Depot Sriwijaya</p>
                    </div>
                  </div>
                  <Badge variant="amber">Pending</Badge>
                </Link>

                <Link
                  href="/orders/PO-KM-2026-0085"
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[11px] bg-[var(--berry-soft)] text-[var(--berry-text)]">
                      <Truck className="h-[18px] w-[18px]" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold truncate">PO-KM-2026-0085 Resi Alert</p>
                      <p className="text-[12px] text-[var(--ink-muted)] truncate">UD Makmur</p>
                    </div>
                  </div>
                  <Badge variant="berry">Resi Anomaly</Badge>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Card 5: Recent Activity */}
          <Card className="lg:col-span-7 min-w-0">
            <CardHeader className="flex flex-row items-center justify-between gap-3">
              <div>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Pantry ledger, blocks, and deliveries</CardDescription>
              </div>
              <Link href="/orders" className="text-[12px] font-semibold text-[var(--amber-text)] hover:underline">
                View All Orders
              </Link>
            </CardHeader>
            <CardContent className="divide-y divide-[var(--row-divider)]">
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
                {
                  icon: AlertTriangle,
                  tile: "bg-[var(--berry-soft)] text-[var(--berry-text)]",
                  title: "Ongkir dispute logged on PO-KM-2026-0079",
                  time: "18 Des 2026",
                  amount: formatIDR(615000),
                },
              ].map((row) => {
                const Icon = row.icon;
                return (
                  <div key={row.title} className="flex items-center justify-between gap-3 py-3">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <span
                        className={`inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[11px] ${row.tile}`}
                      >
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-[var(--ink-primary)] truncate">
                          {row.title}
                        </p>
                        <p className="text-[12px] text-[var(--ink-muted)]">{row.time}</p>
                      </div>
                    </div>
                    <span className="font-mono text-[12px] font-semibold text-[var(--ink-primary)] shrink-0">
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
