"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { Card } from "@/components/ui/Card";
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

export default function SettingsPage() {
  const { state, dispatch } = useStore();
  const toast = useToast();
  const [name, setName] = useState(state.storeName);
  const [kecamatan, setKecamatan] = useState(state.kecamatan);
  const [resetOpen, setResetOpen] = useState(false);
  const [error, setError] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Nama warung tidak boleh kosong.");
      return;
    }
    setError("");
    dispatch({ type: "UPDATE_STORE", name: name.trim(), kecamatan });
    toast("Store settings saved", "success");
  };

  return (
    <AppShell title="Settings">
      <div className="max-w-[680px] space-y-5">
        <Card className="p-5 sm:p-6 space-y-4">
          <h2 className="font-heading text-[16px] font-semibold">Store &amp; Appearance</h2>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="set-name" className="text-[13px] font-medium text-[var(--ink-secondary)]">
                Store Name
              </label>
              <Input
                id="set-name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError("");
                }}
                aria-invalid={Boolean(error)}
              />
              {error && (
                <p className="mt-1.5 text-[12px] font-medium text-[var(--berry-text)]" role="alert">
                  {error}
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <label htmlFor="set-kec" className="text-[13px] font-medium text-[var(--ink-secondary)]">
                Kecamatan
              </label>
              <Input id="set-kec" value={kecamatan} onChange={(e) => setKecamatan(e.target.value)} />
            </div>
            <div className="flex flex-wrap gap-3">
              <Button type="submit">Save Changes</Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() =>
                  dispatch({
                    type: "SET_THEME",
                    theme: state.theme === "light" ? "dark" : "light",
                  })
                }
              >
                Theme: {state.theme === "light" ? "Light (Warm Cream)" : "Dark (Deep Olive)"}
              </Button>
            </div>
          </form>
        </Card>

        <Card variant="callout" tone="berry" className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-heading text-[16px] font-semibold text-[var(--ink-primary)]">
              Reset Demo Data
            </h3>
            <p className="text-[12px] text-[var(--berry-text)] mt-0.5">
              Restore <span className="font-mono">kemas_state</span> in localStorage back to initial Banyumas synthetic data.
            </p>
          </div>
          <Dialog open={resetOpen} onOpenChange={setResetOpen}>
            <DialogTrigger asChild>
              <Button variant="danger" size="sm">
                Reset Demo Data
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Confirm Reset</DialogTitle>
                <DialogDescription>
                  This will clear your local weigh-in claims and restore the default Warung Mbak Sari demo data.
                </DialogDescription>
              </DialogHeader>
              <div className="mt-4 flex justify-end gap-2">
                <Button variant="ghost" onClick={() => setResetOpen(false)}>
                  Cancel
                </Button>
                <Button
                  variant="danger"
                  onClick={() => {
                    dispatch({ type: "RESET" });
                    setResetOpen(false);
                    toast("Demo data restored", "info");
                  }}
                >
                  Confirm Reset
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </Card>
      </div>
    </AppShell>
  );
}
