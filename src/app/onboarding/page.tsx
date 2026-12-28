"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { KemasMark } from "@/components/brand/KemasMark";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";
import { useStore } from "@/lib/store";

export default function OnboardingPage() {
  const router = useRouter();
  const { state, dispatch } = useStore();
  const [name, setName] = useState(state.storeName);
  const [kecamatan, setKecamatan] = useState(state.kecamatan);
  const [riskMode, setRiskMode] = useState(state.riskMode);
  const [buffer, setBuffer] = useState(String(state.alertBuffer));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({
      type: "UPDATE_STORE",
      name: name.trim() || "Warung Mbak Sari",
      kecamatan,
      riskMode,
      alertBuffer: Math.max(1, Number(buffer) || 3),
    });
    dispatch({ type: "SIGN_IN", role: "Buyer" });
    router.push("/overview");
  };

  return (
    <div className="min-h-[100dvh] bg-[var(--bg-canvas)] flex flex-col items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-lg space-y-6">
        <Link href="/" className="flex items-center gap-2.5 w-fit mx-auto">
          <KemasMark size={32} />
          <span className="font-display text-lg font-bold">Kemas</span>
        </Link>

        <Card className="p-6 sm:p-8 space-y-6">
          <div>
            <h1 className="font-display text-2xl font-bold">1-Screen Store Setup</h1>
            <p className="text-sm text-[var(--ink-secondary)] mt-1">
              Configure your warung location and restock alert buffer.
            </p>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="ob-name" className="text-xs font-semibold text-[var(--ink-secondary)]">
                Store / Warung Name
              </label>
              <Input id="ob-name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="ob-kec" className="text-xs font-semibold text-[var(--ink-secondary)]">
                Kecamatan
              </label>
              <Select value={kecamatan} onValueChange={setKecamatan}>
                <SelectTrigger id="ob-kec">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Purwokerto Timur">Purwokerto Timur</SelectItem>
                  <SelectItem value="Purwokerto Utara">Purwokerto Utara</SelectItem>
                  <SelectItem value="Purwokerto Selatan">Purwokerto Selatan</SelectItem>
                  <SelectItem value="Sokaraja">Sokaraja</SelectItem>
                  <SelectItem value="Ajibarang">Ajibarang</SelectItem>
                  <SelectItem value="Wangon">Wangon</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="ob-risk" className="text-xs font-semibold text-[var(--ink-secondary)]">
                  Protection Mode
                </label>
                <Select value={riskMode} onValueChange={setRiskMode}>
                  <SelectTrigger id="ob-risk">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Strict">Strict (COD Only)</SelectItem>
                    <SelectItem value="Balanced">Balanced</SelectItem>
                    <SelectItem value="Flexible">Flexible</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="ob-buf" className="text-xs font-semibold text-[var(--ink-secondary)]">
                  Alert Buffer (Days)
                </label>
                <Input
                  id="ob-buf"
                  type="number"
                  min={1}
                  max={14}
                  value={buffer}
                  onChange={(e) => setBuffer(e.target.value)}
                />
              </div>
            </div>

            <Button type="submit" className="w-full" size="lg">
              Save &amp; Open Overview
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
