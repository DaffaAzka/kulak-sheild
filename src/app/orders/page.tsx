"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/shell/AppShell";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table";
import { useStore } from "@/lib/store";
import { formatIDR } from "@/lib/format";

const statuses = ["All", "Pending Weigh-In", "In Transit", "Completed", "Disputed"];

export default function OrdersPage() {
  const { state } = useStore();
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All" ? state.orders : state.orders.filter((o) => o.status === filter);

  return (
    <AppShell title="Orders & Receive">
      <div className="space-y-5">
        {/* Scrollable status pill tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {statuses.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`rounded-full px-4 py-2 text-[12px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                filter === st
                  ? "bg-[var(--ink-primary)] text-[var(--bg-surface)]"
                  : "bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:bg-[var(--bg-recessed)]"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Desktop Table */}
        <Card className="hidden md:block">
          <CardContent className="p-0 sm:p-0 lg:p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>PO ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Resi</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-mono font-semibold">{order.id}</TableCell>
                    <TableCell className="font-mono text-[12px] text-[var(--ink-secondary)]">{order.date}</TableCell>
                    <TableCell>{order.supplier}</TableCell>
                    <TableCell className="font-mono text-[12px]">{order.resi}</TableCell>
                    <TableCell className="font-mono">{formatIDR(order.total)}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          order.status === "Completed"
                            ? "olive"
                            : order.status === "Disputed"
                            ? "berry"
                            : "amber"
                        }
                      >
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Link href={`/orders/${order.id}`}>
                        <Button size="sm" variant="secondary">
                          Inspect
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Mobile Cards */}
        <div className="grid grid-cols-1 gap-3 md:hidden">
          {filtered.map((order) => (
            <Card key={order.id} className="p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-mono text-[13px] font-semibold">{order.id}</p>
                  <p className="text-[12px] text-[var(--ink-muted)]">
                    {order.supplier} · <span className="font-mono">{order.date}</span>
                  </p>
                </div>
                <Badge
                  variant={
                    order.status === "Completed"
                      ? "olive"
                      : order.status === "Disputed"
                      ? "berry"
                      : "amber"
                  }
                >
                  {order.status}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[13px] font-semibold">{formatIDR(order.total)}</span>
                <Link href={`/orders/${order.id}`}>
                  <Button size="sm" variant="secondary">
                    Inspect &amp; Weigh-In
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
