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
  const [hetBeras, setHetBeras] = useState("12500");

  return (
    <AppShell title="Moderation">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold">Moderator Queue &amp; HET/HAP Baselines</h2>
            <p className="text-sm text-[var(--ink-secondary)]">
              Review quarantined watchlist entries and regional price caps.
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
                  onChange={(e) => setHetBeras(e.target.value)}
                />
                <Button
                  className="w-full"
                  onClick={() =>
                    toast(`Beras SPHP HET updated to ${formatIDR(Number(hetBeras) || 12500)}`, "success")
                  }
                >
                  Save Baseline
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {state.watchlist.map((item) => (
            <Card key={item.key} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <p className="font-display text-base font-bold">{item.key}</p>
                  <Badge variant="berry">{item.status}</Badge>
                </div>
                <p className="text-xs text-[var(--ink-secondary)]">
                  {item.reason} · Reporter: {item.reporter}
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
