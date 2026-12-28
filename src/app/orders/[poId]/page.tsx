"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CircleAlert, Scale } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { Progress } from "@/components/ui/Progress";
import { useStore } from "@/lib/store";
import { useToast } from "@/components/ui/Toast";
import { formatIDR } from "@/lib/format";

function OrderDetailContent() {
  const params = useParams<{ poId: string }>();
  const poId = params.poId;
  const { state, dispatch } = useStore();
  const toast = useToast();
  const order = state.orders.find((o) => o.id === poId);
  const [actualKg, setActualKg] = useState("47.5");

  const expectedKg = 50;
  const numericActual = Number(actualKg);
  const deltaKg = Number.isFinite(numericActual) ? numericActual - expectedKg : 0;

  if (!order) {
    return (
      <AppShell title="PO tidak ditemukan">
        <div className="mx-auto max-w-[520px] py-10">
          <Card className="p-6 text-center">
            <CircleAlert className="mx-auto h-8 w-8 text-[var(--amber-text)]" />
            <h1 className="mt-3 font-heading text-[20px] font-bold">Purchase order tidak ditemukan</h1>
            <p className="mt-1 text-[13px] text-[var(--ink-muted)]">
              ID {poId} tidak ada dalam daftar pesanan lokal.
            </p>
            <Link href="/orders" className="mt-4 inline-flex">
              <Button>Back to Orders</Button>
            </Link>
          </Card>
        </div>
      </AppShell>
    );
  }

  const handleWeighIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!Number.isFinite(numericActual) || numericActual <= 0) {
      toast("Enter a valid scale weight", "error");
      return;
    }
    dispatch({ type: "WEIGH_IN", poId: order.id, actual: numericActual });
    toast(
      numericActual < expectedKg
        ? `Short-weight claim logged (${numericActual} kg vs ${expectedKg} kg)`
        : "Exact weight verified",
      numericActual < expectedKg ? "info" : "success"
    );
  };

  return (
    <AppShell title={order.id}>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/orders">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              Back to Orders
            </Button>
          </Link>
          <Badge variant={order.status === "Completed" ? "olive" : order.status === "Disputed" ? "berry" : "amber"}>
            {order.status}
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Resi Audit vertical stepper + Ongkir comparison bar */}
          <Card className="lg:col-span-7 p-5 sm:p-6 space-y-5 min-w-0">
            <div>
              <h2 className="font-heading text-[16px] font-semibold">Resi &amp; Ongkir Audit</h2>
              <p className="text-[12px] text-[var(--ink-muted)] mt-0.5">
                Resi <span className="font-mono">{order.resi}</span> · {order.supplier} ·{" "}
                <span className="font-mono">{formatIDR(order.total)}</span>
              </p>
            </div>

            <div className="space-y-3 border-l-2 border-[var(--border-strong)] pl-4">
              <div>
                <p className="text-[13px] font-semibold text-[var(--ink-primary)]">
                  <span className="font-mono mr-1.5">06:10 WIB</span> Dispatched
                </p>
                <p className="text-[12px] text-[var(--ink-muted)]">Purwokerto Utara Warehouse</p>
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[var(--berry-text)]">
                  <span className="font-mono mr-1.5">07:15 WIB</span> Route Detour Flagged
                </p>
                <p className="text-[12px] text-[var(--ink-muted)]">
                  Stopped 25 mins outside Sokaraja corridor
                </p>
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[var(--olive-text)]">
                  <span className="font-mono mr-1.5">08:05 WIB</span> Arrived at {state.storeName}
                </p>
                <p className="text-[12px] text-[var(--ink-muted)]">Ready for scale weigh-in</p>
              </div>
            </div>

            <div className="space-y-2 pt-3 border-t border-[var(--border-hairline)]">
              <div className="flex justify-between text-[12px] font-semibold">
                <span>
                  Ongkir Benchmark (<span className="font-mono">Rp 18.000</span> vs.{" "}
                  <span className="font-mono">Rp 15.000</span> avg)
                </span>
                <span className="font-mono text-[var(--amber-text)]">+20%</span>
              </div>
              <Progress value={80} variant="amber" />
            </div>
          </Card>

          {/* Interactive Weigh-In form showing live Berry shortage delta */}
          <Card className="lg:col-span-5 min-w-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scale className="h-4 w-4 text-[var(--amber-cta)]" strokeWidth={1.75} />
                Receiving Weigh-In
              </CardTitle>
              <CardDescription>
                Expected: <span className="font-mono">50 kg</span> · Mutates inventory &amp; Exact-Weight %
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleWeighIn} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="weigh-in" className="text-[13px] font-medium text-[var(--ink-secondary)]">
                    Actual Scale Weight (kg)
                  </label>
                  <Input
                    id="weigh-in"
                    type="number"
                    step="0.1"
                    value={actualKg}
                    onChange={(e) => setActualKg(e.target.value)}
                    className="font-mono"
                  />
                </div>

                <Card
                  variant="callout"
                  tone={deltaKg < 0 ? "berry" : "olive"}
                  className="p-3.5 flex items-center justify-between text-[12px]"
                >
                  <span className="font-semibold">
                    {deltaKg < 0 ? "Short-Weight Delta" : "Weight Match"}
                  </span>
                  <span
                    className={`font-mono font-bold ${
                      deltaKg < 0 ? "text-[var(--berry-text)]" : "text-[var(--olive-text)]"
                    }`}
                  >
                    {deltaKg > 0 ? `+${deltaKg.toFixed(1)} kg` : `${deltaKg.toFixed(1)} kg`}
                  </span>
                </Card>

                <Button type="submit" className="w-full">
                  Submit Weigh-In Claim
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

export default function OrderDetailPage() {
  return (
    <Suspense fallback={null}>
      <OrderDetailContent />
    </Suspense>
  );
}
