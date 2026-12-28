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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "create") {
      dispatch({ type: "UPDATE_STORE", name: storeName.trim() || "Warung Mbak Sari", kecamatan });
    }
    dispatch({ type: "SIGN_IN", role: "Buyer" });
    router.push("/overview");
  };

  return (
    <div className="min-h-[100dvh] bg-[var(--bg-canvas)] flex flex-col lg:flex-row">
      {/* Left sunlit brand panel */}
      <div className="lg:w-1/2 bg-[var(--bg-bento)] border-b lg:border-b-0 lg:border-r border-[var(--border-hairline)] p-6 sm:p-12 flex flex-col justify-between gap-8">
        <Link href="/" className="flex items-center gap-2.5 w-fit">
          <KemasMark size={34} />
          <span className="font-display text-xl font-bold text-[var(--ink-primary)]">Kemas</span>
        </Link>

        <div className="space-y-4 max-w-md">
          <Badge variant="olive">Kabupaten Banyumas · Local Demo</Badge>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[var(--ink-primary)] leading-tight">
            Your morning bahan pokok desk, protected.
          </h1>
          <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
            Jump straight into the Warung Mbak Sari demo store or preview the Moderator queue. All
            state is saved locally in your browser.
          </p>
        </div>

        <p className="text-xs text-[var(--ink-muted)]">
          SYNTHETIC DEMO DATA · Zero external accounts or backend required.
        </p>
      </div>

      {/* Right auth card */}
      <div className="lg:w-1/2 p-6 sm:p-12 flex items-center justify-center">
        <Card className="w-full max-w-md p-6 sm:p-8 space-y-6">
          <div className="inline-flex w-full rounded-full bg-[var(--bg-bento)] p-1 border border-[var(--border-hairline)]">
            <button
              type="button"
              onClick={() => setMode("signin")}
              className={`flex-1 rounded-full py-2 text-sm font-semibold transition-colors cursor-pointer ${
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
              className={`flex-1 rounded-full py-2 text-sm font-semibold transition-colors cursor-pointer ${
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
              <label htmlFor="store-name" className="text-xs font-semibold text-[var(--ink-secondary)]">
                Store Name
              </label>
              <Input
                id="store-name"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                placeholder="Warung Mbak Sari"
              />
            </div>

            {mode === "create" && (
              <div className="space-y-1.5">
                <label htmlFor="kecamatan" className="text-xs font-semibold text-[var(--ink-secondary)]">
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
              {mode === "signin" ? "Enter Demo Store (Warung Mbak Sari)" : "Create & Open Store"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <div className="border-t border-[var(--border-hairline)] pt-4 space-y-2.5">
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => {
                dispatch({ type: "SIGN_IN", role: "Moderator" });
                router.push("/moderation");
              }}
            >
              <ShieldCheck className="h-4 w-4 text-[var(--olive-text)]" />
              Preview as Moderator
            </Button>
            <Button
              variant="ghost"
              className="w-full text-xs"
              onClick={() => {
                dispatch({ type: "SIGN_IN", role: "Buyer" });
                router.push("/onboarding");
              }}
            >
              <UserCheck className="h-4 w-4" />
              Run 1-Screen Onboarding Setup
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
