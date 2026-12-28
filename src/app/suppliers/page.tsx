"use client";

import React from "react";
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

export default function SuppliersPage() {
  const { state } = useStore();

  return (
    <AppShell title="Suppliers">
      <div className="space-y-5">
        <div>
          <h2 className="font-heading text-[24px] font-bold leading-[1.25] tracking-[-0.025em]">
            Banyumas Supplier Directory
          </h2>
          <p className="text-[13px] text-[var(--ink-secondary)]">
            Verified distributors, on-time rates, and Exact-Weight % reliability.
          </p>
        </div>

        <Card className="hidden md:block">
          <CardContent className="p-0 sm:p-0 lg:p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Area</TableHead>
                  <TableHead>On-Time</TableHead>
                  <TableHead>Exact-Weight</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {state.suppliers.map((sup) => (
                  <TableRow key={sup.id}>
                    <TableCell className="font-semibold">{sup.name}</TableCell>
                    <TableCell className="text-[var(--ink-secondary)]">{sup.area}</TableCell>
                    <TableCell className="font-mono">{sup.onTime}%</TableCell>
                    <TableCell className="font-mono">{sup.exact}%</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          sup.status === "GREEN"
                            ? "olive"
                            : sup.status === "CRITICAL"
                            ? "berry"
                            : "amber"
                        }
                      >
                        {sup.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Link href={`/suppliers/${sup.id}`}>
                        <Button size="sm" variant="secondary">
                          Profile
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 gap-3 md:hidden">
          {state.suppliers.map((sup) => (
            <Card key={sup.id} className="p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-heading text-[16px] font-semibold">{sup.name}</p>
                  <p className="text-[12px] text-[var(--ink-muted)]">{sup.area}</p>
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
                  {sup.status}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-[12px] font-mono">
                <span>On-Time: {sup.onTime}% · Exact: {sup.exact}%</span>
                <Link href={`/suppliers/${sup.id}`}>
                  <Button size="sm" variant="secondary">
                    Profile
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
