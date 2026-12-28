"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { useStore } from "@/lib/store";

function SupplierDetailContent() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const { state } = useStore();
  const sup = state.suppliers.find((s) => s.id === id) ?? state.suppliers[0];

  return (
    <AppShell title={sup.name}>
      <div className="space-y-5">
        <Link href="/suppliers">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
            Back to Suppliers
          </Button>
        </Link>

        <Card className="p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold">{sup.name}</h2>
              <p className="text-sm text-[var(--ink-secondary)]">
                {sup.area} · Terms: {sup.terms} · {sup.orders} completed orders
              </p>
            </div>
            <Badge
              variant={
                sup.status === "GREEN"
                  ? "olive"
                  : sup.status === "CRITICAL"
                  ? "berry"
                  : "amber"
              }
            >
              {sup.status} (Risk {sup.risk})
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[var(--border-hairline)]">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span>On-Time Delivery</span>
                <span className="font-mono-num">{sup.onTime}%</span>
              </div>
              <Progress value={sup.onTime} variant="olive" />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span>Exact-Weight Reliability</span>
                <span className="font-mono-num">{sup.exact}%</span>
              </div>
              <Progress value={sup.exact} variant="indigo" />
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

export default function SupplierDetailPage() {
  return (
    <Suspense fallback={null}>
      <SupplierDetailContent />
    </Suspense>
  );
}
