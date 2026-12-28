"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/Dialog";
import { useStore } from "@/lib/store";
import { useToast } from "@/components/ui/Toast";
import { formatIDR } from "@/lib/format";

export default function ModerationPage() {
  const { state, dispatch } = useStore();
  const toast = useToast();
  const [hetBeras, setHetBeras] = useState(String(state.berasHet));
  const [baselineError, setBaselineError] = useState("");

  if (state.role !== "Moderator") {
    return (
      <AppShell title="Moderation">
        <div className="mx-auto max-w-[520px] py-10">
          <Card className="p-6 text-center">
            <h1 className="font-heading text-[20px] font-bold">Moderator access required</h1>
            <p className="mt-1 text-[13px] text-[var(--ink-muted)]">
              Switch to the Moderator demo role to open the review queue.
            </p>
          </Card>
        </div>
      </AppShell>
    );
  }

  const localCount = state.watchlist.filter((w) => w.status === "LOCAL QUARANTINE").length;
  const verifiedCount = state.watchlist.filter((w) => w.status === "NETWORK VERIFIED").length;

  return (
    <AppShell title="Moderation">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-[24px] font-bold leading-[1.25] tracking-[-0.025em]">
              Moderator Queue &amp; Baselines
            </h2>
            <p className="text-[13px] text-[var(--ink-secondary)]">
              Review quarantined watchlist entries and regional HET/HAP price caps.
            </p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button size="sm">Edit HET/HAP Baseline</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit HET/HAP Baseline</DialogTitle>
                <DialogDescription>
                  Update regional Beras SPHP HET cap for Kabupaten Banyumas.
                </DialogDescription>
              </DialogHeader>
              <div className="mt-4 space-y-4">
                <Input
                  type="number"
                  value={hetBeras}
                  onChange={(e) => {
                    setHetBeras(e.target.value);
                    setBaselineError("");
                  }}
                  className="font-mono"
                />
                {baselineError && (
                  <p className="text-[12px] font-medium text-[var(--berry-text)]" role="alert">
                    {baselineError}
                  </p>
                )}
                <Button
                  className="w-full"
                  onClick={() => {
                    const value = Number(hetBeras);
                    if (!Number.isFinite(value) || value <= 0) {
                      setBaselineError("Masukkan HET yang lebih besar dari Rp0.");
                      return;
                    }
                    dispatch({ type: "UPDATE_BERAS_HET", value });
                    toast(`Beras SPHP HET updated to ${formatIDR(value)}`, "success");
                  }}
                >
                  Save Baseline
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Cap KPI strip at 4 cards */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          <Card className="p-4">
            <p className="text-[12px] text-[var(--ink-muted)]">Watchlist Entries</p>
            <p className="font-mono text-[24px] font-bold mt-1">{state.watchlist.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-[12px] text-[var(--ink-muted)]">Local Quarantine</p>
            <p className="font-mono text-[24px] font-bold text-[var(--amber-text)] mt-1">{localCount}</p>
          </Card>
          <Card className="p-4">
            <p className="text-[12px] text-[var(--ink-muted)]">Network Verified</p>
            <p className="font-mono text-[24px] font-bold text-[var(--berry-text)] mt-1">{verifiedCount}</p>
          </Card>
          <Card className="p-4">
            <p className="text-[12px] text-[var(--ink-muted)]">Beras SPHP HET</p>
            <p className="font-mono text-[24px] font-bold text-[var(--olive-text)] mt-1">
              {formatIDR(Number(hetBeras) || 12500)}
            </p>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {state.watchlist.map((item) => (
            <Card key={item.key} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-heading text-[16px] font-semibold">{item.key}</p>
                  <Badge variant="berry">{item.status}</Badge>
                </div>
                <p className="text-[12px] text-[var(--ink-secondary)]">
                  {item.reason} · Reporter: {item.reporter} ·{" "}
                  <span className="font-mono">{item.hops}-hop</span>
                </p>
              </div>
              <Button
                size="sm"
                variant="olive"
                onClick={() => {
                  dispatch({
                    type: "UPDATE_WATCHLIST_STATUS",
                    key: item.key,
                    status: "NETWORK VERIFIED",
                  });
                  toast(`${item.key} marked NETWORK VERIFIED`, "success");
                }}
              >
                Verify Network Block
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
