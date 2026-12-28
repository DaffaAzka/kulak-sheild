"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Scale } from "lucide-react";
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
  const order = state.orders.find((o) => o.id === poId) ?? state.orders[0];
  const [actualKg, setActualKg] = useState("47.5");

  const handleWeighIn = (e: React.FormEvent) => {
    e.preventDefault();
    const val = Number(actualKg);
    if (!Number.isFinite(val) || val <= 0) {
      toast("Enter a valid scale weight", "error");
      return;
    }
    dispatch({ type: "WEIGH_IN", poId: order.id, actual: val });
    toast(
      val < 50 ? `Short-weight claim logged (${val} kg vs 50 kg)` : "Exact weight verified",
      val < 50 ? "info" : "success"
    );
  };

  return (
    <AppShell title={order.id}>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/orders">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" />
              Back to Orders
            </Button>
          </Link>
          <Badge variant={order.status === "Completed" ? "olive" : "amber"}>{order.status}</Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Resi route anomaly timeline + Ongkir benchmark */}
          <Card className="lg:col-span-7 p-5 sm:p-6 space-y-5">
            <div>
              <h2 className="font-display text-lg font-bold">Resi &amp; Ongkir Audit</h2>
              <p className="text-xs text-[var(--ink-secondary)]">
                Resi {order.resi} · {order.supplier} · {formatIDR(order.total)}
              </p>
            </div>

            <div className="space-y-3 border-l-2 border-[var(--border-strong)] pl-4">
              <div>
                <p className="text-xs font-bold text-[var(--ink-primary)]">06:10 WIB · Dispatched</p>
                <p className="text-xs text-[var(--ink-muted)]">Purwokerto Utara Warehouse</p>
              </div>
              <div>
                <p className="text-xs font-bold text-[var(--berry-text)]">
                  07:15 WIB · Route Detour Flagged
                </p>
                <p className="text-xs text-[var(--ink-muted)]">
                  Stopped 25 mins outside Sokaraja corridor
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-[var(--olive-text)]">
                  08:05 WIB · Arrived at {state.storeName}
                </p>
                <p className="text-xs text-[var(--ink-muted)]">Ready for scale weigh-in</p>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-[var(--border-hairline)]">
              <div className="flex justify-between text-xs font-semibold">
                <span>Ongkir Benchmark (Rp 18.000 vs. Rp 15.000 avg)</span>
                <span className="font-mono-num text-[var(--amber-text)]">+20%</span>
              </div>
              <Progress value={80} variant="amber" />
            </div>
          </Card>

          {/* Interactive Weigh-In form */}
          <Card className="lg:col-span-5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scale className="h-5 w-5 text-[var(--amber)]" />
                Receiving Weigh-In
              </CardTitle>
              <CardDescription>
                Expected: 50 kg · Mutates inventory &amp; vendor Exact-Weight %
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleWeighIn} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="weigh-in" className="text-xs font-semibold text-[var(--ink-secondary)]">
                    Actual Scale Weight (kg)
                  </label>
                  <Input
                    id="weigh-in"
                    type="number"
                    step="0.1"
                    value={actualKg}
                    onChange={(e) => setActualKg(e.target.value)}
                  />
                </div>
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
