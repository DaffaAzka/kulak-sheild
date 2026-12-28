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
  const [error, setError] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const bufferNumber = Number(buffer);
    if (!name.trim()) {
      setError("Nama warung tidak boleh kosong.");
      return;
    }
    if (!Number.isFinite(bufferNumber) || bufferNumber < 1 || bufferNumber > 14) {
      setError("Buffer stok harus antara 1 sampai 14 hari.");
      return;
    }
    setError("");
    dispatch({
      type: "UPDATE_STORE",
      name: name.trim(),
      kecamatan,
      riskMode,
      alertBuffer: bufferNumber,
    });
    dispatch({ type: "SIGN_IN", role: "Buyer" });
    router.push("/overview");
  };

  return (
    <div className="min-h-[100dvh] bg-[var(--bg-bento)] flex flex-col items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-[560px] space-y-6">
        <Link href="/" className="flex items-center gap-2.5 w-fit mx-auto">
          <KemasMark size={30} />
          <span className="font-heading text-[18px] font-bold tracking-[-0.03em]">Kemas</span>
        </Link>

        <Card className="p-6 sm:p-8 space-y-6">
          <div>
            <h1 className="font-heading text-[24px] font-bold leading-[1.25] tracking-[-0.025em]">
              1-Screen Store Setup
            </h1>
            <p className="text-[14px] text-[var(--ink-secondary)] mt-1">
              Configure your warung location and restock alert buffer.
            </p>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="ob-name" className="text-[13px] font-medium text-[var(--ink-secondary)]">
                Store / Warung Name
              </label>
              <Input
                id="ob-name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError("");
                }}
                aria-invalid={Boolean(error && !name.trim())}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="ob-kec" className="text-[13px] font-medium text-[var(--ink-secondary)]">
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
                <label htmlFor="ob-risk" className="text-[13px] font-medium text-[var(--ink-secondary)]">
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
                <label htmlFor="ob-buf" className="text-[13px] font-medium text-[var(--ink-secondary)]">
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

            {error && (
              <p className="text-[12px] font-medium text-[var(--berry-text)]" role="alert">
                {error}
              </p>
            )}

            <Button type="submit" className="w-full" size="lg">
              Save &amp; Open Overview
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
