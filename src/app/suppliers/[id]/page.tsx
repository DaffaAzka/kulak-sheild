"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CircleAlert } from "lucide-react";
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
  const sup = state.suppliers.find((s) => s.id === id);

  if (!sup) {
    return (
      <AppShell title="Supplier tidak ditemukan">
        <div className="mx-auto max-w-[520px] py-10">
          <Card className="p-6 text-center">
            <CircleAlert className="mx-auto h-8 w-8 text-[var(--amber-text)]" />
            <h1 className="mt-3 font-heading text-[20px] font-bold">Supplier tidak ditemukan</h1>
            <p className="mt-1 text-[13px] text-[var(--ink-muted)]">
              ID supplier {id} tidak ada dalam direktori demo.
            </p>
            <Link href="/suppliers" className="mt-4 inline-flex">
              <Button>Back to Suppliers</Button>
            </Link>
          </Card>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title={sup.name}>
      <div className="space-y-5">
        <Link href="/suppliers">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            Back to Suppliers
          </Button>
        </Link>

        <Card className="p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-heading text-[24px] font-bold">{sup.name}</h2>
              <p className="text-[13px] text-[var(--ink-secondary)]">
                {sup.area} · Terms: <span className="font-mono">{sup.terms}</span> ·{" "}
                <span className="font-mono">{sup.orders}</span> orders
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
              {sup.status} (Risk <span className="font-mono">{sup.risk}</span>)
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[var(--border-hairline)]">
            <div className="space-y-1.5">
              <div className="flex justify-between text-[12px] font-semibold">
                <span>On-Time Delivery</span>
                <span className="font-mono">{sup.onTime}%</span>
              </div>
              <Progress value={sup.onTime} variant="olive" />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-[12px] font-semibold">
                <span>Exact-Weight Reliability</span>
                <span className="font-mono">{sup.exact}%</span>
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
