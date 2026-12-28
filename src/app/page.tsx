"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Package,
  ShieldAlert,
  Sparkles,
  Truck,
  CheckCircle2,
  AlertTriangle,
  Scale,
} from "lucide-react";
import { KemasMark } from "@/components/brand/KemasMark";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { useStore } from "@/lib/store";

const previewTabs = [
  {
    id: "low-stock",
    label: "Low-Stock Alerts",
    badge: "3 Items Below Par",
    badgeVariant: "amber" as const,
    rows: [
      { name: "Beras Medium Bulog SPHP", meta: "12 kg left (1.7 days)", right: "Reorder 20 kg" },
      { name: "Minyak Goreng MINYAKITA", meta: "4 L left (1.1 days)", right: "Reorder 10 L" },
      { name: "Gula Pasir Curah", meta: "3 kg left (2.0 days)", right: "Reorder 6 kg" },
    ],
  },
  {
    id: "fraud-caught",
    label: "2-Hop Fraud Caught",
    badge: "Blocked Trap",
    badgeVariant: "berry" as const,
    rows: [
      { name: "CV Amanah Murah", meta: "Risk 94 · DP_100 + stolen nota photo", right: "Quarantined" },
      { name: "Shared WA 0895-xxxx-9912", meta: "2-hop link to 3 flagged accounts", right: "Network Alert" },
      { name: "Saved Potential Loss", meta: "Blocked before transfer", right: "Rp 1.850.000" },
    ],
  },
  {
    id: "safe-split",
    label: "Cheapest Safe Split",
    badge: "2 Verified Vendors",
    badgeVariant: "olive" as const,
    rows: [
      { name: "Depot Sriwijaya (Purwokerto Utara)", meta: "Beras SPHP + Gula Curah · COD", right: "Rp 349.500" },
      { name: "UD Makmur (Sokaraja)", meta: "MINYAKITA · COD / Transfer", right: "Rp 154.000" },
      { name: "Total vs. HET/HAP Ceiling", meta: "Under regional cap", right: "-Rp 42.500" },
    ],
  },
];

const workflowSteps = [
  {
    step: "01",
    title: "Track daily bahan pokok",
    desc: "Log warung usage in seconds. Kemas calculates days-left burn rate against your par buffer and regional HET/HAP ceilings.",
  },
  {
    step: "02",
    title: "Filter traps before you pay",
    desc: "Run a sourcing mandate. Kemas inspects 2-hop phone/bank links, checks nota ELA heatmaps, and probes uncertain vendors.",
  },
  {
    step: "03",
    title: "Verify resi and weigh-in",
    desc: "Approve split COD orders, catch ongkir markups, and log actual scale weight on arrival so vendor reliability stays honest.",
  },
];

export default function LandingPage() {
  const router = useRouter();
  const { dispatch } = useStore();
  const [activePreview, setActivePreview] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  const handleDemoEnter = () => {
    dispatch({ type: "SIGN_IN", role: "Buyer" });
    router.push("/overview");
  };

  const currentPreview = previewTabs[activePreview];

  return (
    <div className="min-h-[100dvh] bg-[var(--bg-canvas)] text-[var(--ink-primary)] overflow-x-clip">
      {/* Sticky warm cream navbar */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <KemasMark size={32} />
            <span className="font-display text-lg font-bold tracking-tight">Kemas</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--ink-secondary)]">
            <a href="#specialists" className="hover:text-[var(--ink-primary)]">
              Capabilities
            </a>
            <a href="#workflow" className="hover:text-[var(--ink-primary)]">
              Workflow
            </a>
            <a href="#comparison" className="hover:text-[var(--ink-primary)]">
              Protection
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link href="/login">
              <Button variant="secondary" size="sm">
                Sign In
              </Button>
            </Link>
            <Button size="sm" onClick={handleDemoEnter}>
              Enter Demo Store
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-5 min-w-0">
            <Badge variant="amber">Kabupaten Banyumas · Safe Supply Organizer</Badge>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--ink-primary)] leading-[1.12]">
              Restock bahan pokok cheaper, without falling for wholesale traps.
            </h1>
            <p className="text-base sm:text-lg text-[var(--ink-secondary)] max-w-xl leading-relaxed">
              Kemas organizes your daily warung pantry, splits orders across verified local suppliers,
              catches 2-hop fraud rings, and checks short-weight deliveries at the scale.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button size="lg" onClick={handleDemoEnter}>
                Enter Demo Store (Warung Mbak Sari)
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Link href="/onboarding">
                <Button variant="secondary" size="lg">
                  Setup Your Store
                </Button>
              </Link>
            </div>
          </div>

          {/* Interactive 3-tab Luma app preview card */}
          <div className="lg:col-span-6 min-w-0">
            <div className="luma-mat p-4 sm:p-5">
              <Card className="p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {previewTabs.map((tab, idx) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActivePreview(idx)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          activePreview === idx
                            ? "bg-[var(--ink-primary)] text-[var(--bg-surface)]"
                            : "bg-[var(--bg-bento)] text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)]"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                  <Badge variant={currentPreview.badgeVariant}>{currentPreview.badge}</Badge>
                </div>

                <div className="divide-y divide-[var(--border-row)]">
                  {currentPreview.rows.map((row) => (
                    <div key={row.name} className="flex items-center justify-between gap-3 py-3">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[var(--ink-primary)] truncate">
                          {row.name}
                        </p>
                        <p className="text-xs text-[var(--ink-muted)] truncate">{row.meta}</p>
                      </div>
                      <span className="font-mono-num text-xs font-semibold text-[var(--ink-primary)] shrink-0">
                        {row.right}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* 4 tinted stat cards (SYNTHETIC DEMO DATA) */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Demo Workspace Snapshot
            </p>
            <Badge variant="neutral">SYNTHETIC DEMO DATA</Badge>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <Card className="p-5 bg-[var(--olive-soft)] border-[var(--olive-border)]">
              <p className="text-xs font-semibold text-[var(--olive-text)]">Verified Local Suppliers</p>
              <p className="font-display text-2xl font-bold mt-1 text-[var(--ink-primary)]">3 Green</p>
              <p className="text-xs text-[var(--ink-secondary)] mt-1">Purwokerto, Sokaraja, Ajibarang</p>
            </Card>
            <Card className="p-5 bg-[var(--berry-soft)] border-[var(--berry-border)]">
              <p className="text-xs font-semibold text-[var(--berry-text)]">2-Hop Traps Blocked</p>
              <p className="font-display text-2xl font-bold mt-1 text-[var(--ink-primary)]">Rp 1.850.000</p>
              <p className="text-xs text-[var(--ink-secondary)] mt-1">CV Amanah Murah quarantined</p>
            </Card>
            <Card className="p-5 bg-[var(--amber-soft)] border-[var(--amber-border)]">
              <p className="text-xs font-semibold text-[var(--amber-text)]">Items Below Par</p>
              <p className="font-display text-2xl font-bold mt-1 text-[var(--ink-primary)]">3 SKUs</p>
              <p className="text-xs text-[var(--ink-secondary)] mt-1">Beras SPHP, MINYAKITA, Gula</p>
            </Card>
            <Card className="p-5 bg-[var(--indigo-soft)] border-[var(--indigo-border)]">
              <p className="text-xs font-semibold text-[var(--indigo-text)]">Avg. Split Savings</p>
              <p className="font-display text-2xl font-bold mt-1 text-[var(--ink-primary)]">6.8%</p>
              <p className="text-xs text-[var(--ink-secondary)] mt-1">Under regional HET/HAP cap</p>
            </Card>
          </div>
        </section>

        {/* Asymmetric 4-specialist bento grid */}
        <section id="specialists" className="space-y-5">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Four focused tools for daily warung supply
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] mt-1.5">
              Built around how Indonesian warung sembako and small cafés actually buy, check, and receive stock.
            </p>
          </div>

          <div className="luma-mat p-4 sm:p-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <Card className="md:col-span-7 p-6 flex flex-col justify-between gap-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-[var(--amber-soft)] text-[var(--amber-text)]">
                    <Package className="h-5 w-5" />
                  </div>
                  <Badge variant="amber">Daily Burn Rate</Badge>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold">Bahan Baku Pantry Organizer</h3>
                  <p className="text-sm text-[var(--ink-secondary)] mt-1">
                    Track Beras SPHP, MINYAKITA, Gula Curah, Telur, and Cabai against regional HET/HAP
                    ceilings with 1-tap usage logging.
                  </p>
                </div>
              </Card>

              <Card className="md:col-span-5 p-6 flex flex-col justify-between gap-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-[var(--olive-soft)] text-[var(--olive-text)]">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <Badge variant="olive">Split Orders</Badge>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold">Cheapest Safe Sourcing</h3>
                  <p className="text-sm text-[var(--ink-secondary)] mt-1">
                    Compare split-basket COD offers from verified Banyumas distributors before locking a PO.
                  </p>
                </div>
              </Card>

              <Card className="md:col-span-5 p-6 flex flex-col justify-between gap-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-[var(--berry-soft)] text-[var(--berry-text)]">
                    <ShieldAlert className="h-5 w-5" />
                  </div>
                  <Badge variant="berry">2-Hop Graph</Badge>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold">Anti-Fraud & Nota X-Ray</h3>
                  <p className="text-sm text-[var(--ink-secondary)] mt-1">
                    Spot recycled WhatsApp numbers, DP_100 traps, and edited nota photos with ELA heatmaps.
                  </p>
                </div>
              </Card>

              <Card className="md:col-span-7 p-6 flex flex-col justify-between gap-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-[var(--indigo-soft)] text-[var(--indigo-text)]">
                    <Truck className="h-5 w-5" />
                  </div>
                  <Badge variant="indigo">Weigh-In Gate</Badge>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold">Resi & Short-Weight Protection</h3>
                  <p className="text-sm text-[var(--ink-secondary)] mt-1">
                    Flag resi route anomalies, benchmark ongkir rates, and record actual scale weight on
                    delivery to update vendor reliability.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Interactive 3-step workflow stepper */}
        <section id="workflow" className="space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold">How a morning restock works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {workflowSteps.map((item, idx) => {
              const active = activeStep === idx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`text-left rounded-[20px] border p-6 transition-colors cursor-pointer ${
                    active
                      ? "border-[var(--amber)] bg-[var(--bg-surface)] shadow-[var(--shadow-luma)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-bento)]/60 hover:bg-[var(--bg-surface)]"
                  }`}
                >
                  <span className="font-mono-num text-xs font-semibold text-[var(--amber-text)]">
                    STEP {item.step}
                  </span>
                  <h3 className="font-display text-lg font-bold mt-2">{item.title}</h3>
                  <p className="text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed">{item.desc}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Berry vs. Olive Before/After split card */}
        <section id="comparison" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="p-6 bg-[var(--berry-soft)] border-[var(--berry-border)] space-y-3">
            <div className="flex items-center gap-2 text-[var(--berry-text)]">
              <AlertTriangle className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-wider">Without Protection</span>
            </div>
            <h3 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              Blind DP_100 transfers &amp; short-weight sacks
            </h3>
            <ul className="space-y-2 text-sm text-[var(--ink-secondary)]">
              <li>Chasing cheap WhatsApp promos without checking 2-hop phone links</li>
              <li>Overpaying ongkir or missing resi route detours</li>
              <li>Discovering 47.5 kg on a 50 kg sack too late</li>
            </ul>
          </Card>

          <Card className="p-6 bg-[var(--olive-soft)] border-[var(--olive-border)] space-y-3">
            <div className="flex items-center gap-2 text-[var(--olive-text)]">
              <CheckCircle2 className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-wider">With Kemas</span>
            </div>
            <h3 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              Verified COD splits &amp; scale-checked receiving
            </h3>
            <ul className="space-y-2 text-sm text-[var(--ink-secondary)]">
              <li>2-hop syndicate graph &amp; nota ELA check before any transfer</li>
              <li>Split orders across Green-rated Banyumas suppliers</li>
              <li>Weigh-in claim updates inventory and supplier Exact-Weight %</li>
            </ul>
          </Card>
        </section>

        {/* Deep-olive closing CTA banner */}
        <section className="rounded-[24px] bg-[#232719] text-[#F7F2E8] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A2AB73]">
              <Scale className="h-4 w-4" />
              Ready to test in browser
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Open the Warung Mbak Sari demo workspace
            </h2>
            <p className="text-sm text-[#C8C3B6]">
              All data is synthetic Kabupaten Banyumas demo data stored locally in your browser.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button size="lg" onClick={handleDemoEnter}>
              Enter Demo Store
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </section>
      </main>

      {/* Honest footer */}
      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--ink-muted)]">
          <div className="flex items-center gap-2">
            <KemasMark size={22} />
            <span className="font-semibold text-[var(--ink-primary)]">Kemas</span>
            <span>· Safe Supply Organizer (SYNTHETIC DEMO DATA)</span>
          </div>
          <p>Local-first browser prototype for Kabupaten Banyumas bahan pokok workflows.</p>
        </div>
      </footer>
    </div>
  );
}
