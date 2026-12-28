"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck, UserCheck } from "lucide-react";
import { KemasMark } from "@/components/brand/KemasMark";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { useStore } from "@/lib/store";

export default function LoginPage() {
  const router = useRouter();
  const { dispatch } = useStore();
  const [mode, setMode] = useState<"signin" | "create">("signin");
  const [storeName, setStoreName] = useState("Warung Mbak Sari");
  const [kecamatan, setKecamatan] = useState("Purwokerto Timur");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storeName.trim()) {
      setError("Nama warung tidak boleh kosong.");
      return;
    }
    setError("");
    if (mode === "create") {
      dispatch({ type: "UPDATE_STORE", name: storeName.trim(), kecamatan });
    }
    dispatch({ type: "SIGN_IN", role: "Buyer" });
    router.push("/overview");
  };

  return (
    <div className="min-h-[100dvh] bg-[var(--bg-bento)] grid grid-cols-1 lg:grid-cols-12">
      {/* Left calm dot-grid schematic panel */}
      <div className="hidden lg:flex lg:col-span-6 pantry-grid border-r border-[var(--border-hairline)] p-12 flex-col justify-between">
        <Link href="/" className="flex items-center gap-2.5 w-fit">
          <KemasMark size={30} />
          <span className="font-heading text-[18px] font-bold tracking-[-0.03em] text-[var(--ink-primary)]">
            Kemas
          </span>
        </Link>

        <Card className="p-6 max-w-md space-y-4">
          <Badge variant="olive">Kabupaten Banyumas · Local Demo</Badge>
          <h1 className="font-heading text-[24px] font-bold leading-[1.25] tracking-[-0.025em]">
            Your morning bahan pokok desk, protected.
          </h1>
          <p className="text-[14px] leading-[1.5] text-[var(--ink-secondary)]">
            Screen wholesale suppliers, inspect 2-hop fraud rings, and log scale weigh-ins inside
            one calm pantry workspace.
          </p>
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Card variant="well" className="p-3">
              <p className="font-mono text-[14px] font-semibold">3 Green</p>
              <p className="text-[12px] text-[var(--ink-muted)]">Verified Vendors</p>
            </Card>
            <Card variant="well" className="p-3">
              <p className="font-mono text-[14px] font-semibold text-[var(--berry-text)]">Risk 94</p>
              <p className="text-[12px] text-[var(--ink-muted)]">Trap Blocked</p>
            </Card>
          </div>
        </Card>

        <span className="font-mono text-[12px] text-[var(--ink-muted)]">
          SYNTHETIC DEMO DATA · Zero external backend required
        </span>
      </div>

      {/* Right white form card */}
      <div className="lg:col-span-6 p-4 sm:p-8 lg:p-12 flex flex-col items-center justify-center">
        <div className="lg:hidden mb-6">
          <Link href="/" className="flex items-center gap-2.5">
            <KemasMark size={30} />
            <span className="font-heading text-[18px] font-bold tracking-[-0.03em]">Kemas</span>
          </Link>
        </div>

        <Card className="w-full max-w-[440px] rounded-[24px] p-6 sm:p-8 space-y-6">
          <div className="inline-flex w-full rounded-full bg-[var(--bg-recessed)] p-1 border border-[var(--border-hairline)]">
            <button
              type="button"
              onClick={() => setMode("signin")}
              className={`flex-1 rounded-full py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                mode === "signin"
                  ? "bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-[var(--shadow-luma-sm)]"
                  : "text-[var(--ink-secondary)]"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode("create")}
              className={`flex-1 rounded-full py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                mode === "create"
                  ? "bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-[var(--shadow-luma-sm)]"
                  : "text-[var(--ink-secondary)]"
              }`}
            >
              Create Store
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="store-name" className="text-[13px] font-medium text-[var(--ink-secondary)]">
                Store Name
              </label>
              <Input
                id="store-name"
                value={storeName}
                onChange={(e) => {
                  setStoreName(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Warung Mbak Sari"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "store-name-error" : undefined}
              />
              {error && (
                <p id="store-name-error" className="mt-1.5 text-[12px] font-medium text-[var(--berry-text)]">
                  {error}
                </p>
              )}
            </div>

            {mode === "create" && (
              <div className="space-y-1.5">
                <label htmlFor="kecamatan" className="text-[13px] font-medium text-[var(--ink-secondary)]">
                  Kecamatan (Kabupaten Banyumas)
                </label>
                <Input
                  id="kecamatan"
                  value={kecamatan}
                  onChange={(e) => setKecamatan(e.target.value)}
                  placeholder="Purwokerto Timur"
                />
              </div>
            )}

            <Button type="submit" className="w-full" size="lg">
              {mode === "signin" ? "Enter Demo Store" : "Create & Open Store"}
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Button>
          </form>

          <div className="border-t border-[var(--border-hairline)] pt-4 space-y-2">
            <Button
              variant="secondary"
              className="w-full justify-between"
              onClick={() => {
                dispatch({ type: "SIGN_IN", role: "Buyer" });
                router.push("/overview");
              }}
            >
              <span className="flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-[var(--olive-text)]" strokeWidth={1.75} />
                Demo Buyer (Warung Mbak Sari)
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
            </Button>
            <Button
              variant="outline"
              className="w-full justify-between"
              onClick={() => {
                dispatch({ type: "SIGN_IN", role: "Moderator" });
                router.push("/moderation");
              }}
            >
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[var(--ink-primary)]" strokeWidth={1.75} />
                Preview Moderator
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
