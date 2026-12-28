"use client";

import React from "react";
import { AppShell } from "@/components/shell/AppShell";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table";
import { useStore } from "@/lib/store";

export default function WatchlistPage() {
  const { state } = useStore();

  return (
    <AppShell title="Watchlist">
      <div className="space-y-5">
        <div>
          <h2 className="font-heading text-[24px] font-bold leading-[1.25] tracking-[-0.025em]">
            Quarantined Entities &amp; 2-Hop Rings
          </h2>
          <p className="text-[13px] text-[var(--ink-secondary)]">
            Anti-poisoning attribution separates local warung reports from network-verified blocks.
          </p>
        </div>

        <Card className="hidden md:block">
          <CardContent className="p-0 sm:p-0 lg:p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Entity</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Hops</TableHead>
                  <TableHead>Reporter</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {state.watchlist.map((entry) => (
                  <TableRow key={entry.key}>
                    <TableCell className="font-semibold">{entry.key}</TableCell>
                    <TableCell>{entry.type}</TableCell>
                    <TableCell className="font-mono">{entry.hops}</TableCell>
                    <TableCell>{entry.reporter}</TableCell>
                    <TableCell className="text-[var(--ink-secondary)]">{entry.reason}</TableCell>
                    <TableCell>
                      <Badge variant="berry">{entry.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 gap-3 md:hidden">
          {state.watchlist.map((entry) => (
            <Card key={entry.key} className="p-4 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <p className="font-heading text-[16px] font-semibold">{entry.key}</p>
                <Badge variant="berry">{entry.status}</Badge>
              </div>
              <p className="text-[13px] text-[var(--ink-secondary)]">{entry.reason}</p>
              <p className="text-[12px] text-[var(--ink-muted)]">
                Reporter: {entry.reporter} · <span className="font-mono">{entry.hops}-hop</span> ·{" "}
                <span className="font-mono">{entry.date}</span>
              </p>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
