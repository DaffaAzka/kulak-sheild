"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Package,
  ShieldAlert,
  Split,
  Truck,
  CheckCircle2,
  AlertTriangle,
  Scale,
  Menu,
} from "lucide-react";
import { KemasMark } from "@/components/brand/KemasMark";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/Sheet";
import { useStore } from "@/lib/store";

const previewTabs = [
  {
    id: "low-stock",
    label: "Low Stock",
    badge: "3 Items Low",
    badgeVariant: "amber" as const,
    rows: [
      { name: "Beras Medium Bulog SPHP", meta: "12 kg left · 1.7 days burn", right: "20 kg par" },
      { name: "Minyak Goreng MINYAKITA", meta: "4 L left · 1.1 days burn", right: "10 L par" },
      { name: "Gula Pasir Curah", meta: "3 kg left · 2.0 days burn", right: "6 kg par" },
    ],
  },
  {
    id: "fraud-caught",
    label: "2-Hop Catch",
    badge: "Blocked Trap",
    badgeVariant: "berry" as const,
    rows: [
      { name: "CV Amanah Murah", meta: "Risk 94 · DP_100 + stolen nota", right: "Quarantined" },
      { name: "WA 0895-xxxx-9912", meta: "2-hop link to 3 flagged accounts", right: "Network Alert" },
      { name: "Avoided Transfer Loss", meta: "Flagged before DP payment", right: "Rp 1.850.000" },
    ],
  },
  {
    id: "safe-split",
    label: "Best Split",
    badge: "2 Verified COD",
    badgeVariant: "olive" as const,
    rows: [
      { name: "Depot Sriwijaya (PWT Utara)", meta: "Beras SPHP + Gula Curah · COD", right: "Rp 349.500" },
      { name: "UD Makmur (Sokaraja)", meta: "MINYAKITA · COD / Transfer", right: "Rp 154.000" },
      { name: "Delta vs. HET/HAP Cap", meta: "Under Banyumas ceiling", right: "-Rp 42.500" },
    ],
  },
];

const workflowSteps = [
  {
    step: "01",
    short: "Track",
    title: "Log daily bahan pokok usage",
    desc: "Record morning sales in one tap. Kemas calculates days-left burn rate against your par buffer and regional HET/HAP ceilings.",
    readout: "3 SKUs flagged below 3-day buffer",
  },
  {
    step: "02",
    short: "Audit & Probe",
    title: "Screen 2-hop fraud before paying",
    desc: "Run a sourcing mandate. Kemas checks 2-hop phone and bank links, runs nota ELA heatmaps, and probes uncertain vendors.",
    readout: "CV Amanah Murah quarantined at Risk 94",
  },
  {
    step: "03",
    short: "Lock & Weigh-In",
    title: "Verify resi and scale weight",
    desc: "Approve split COD orders, catch ongkir markups, and log actual scale weight on arrival so vendor scores stay accurate.",
    readout: "PO-KM-2026-0084 scale check ready",
  },
];

export default function LandingPage() {
  const router = useRouter();
  const { dispatch } = useStore();
  const [activePreview, setActivePreview] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [navOpen, setNavOpen] = useState(false);

  const handleDemoEnter = () => {
    dispatch({ type: "SIGN_IN", role: "Buyer" });
    router.push("/overview");
  };

  const currentPreview = previewTabs[activePreview];
  const currentStep = workflowSteps[activeStep];

  return (
    <div className="min-h-[100dvh] bg-[var(--bg-canvas)] text-[var(--ink-primary)] overflow-x-clip">
      {/* Sticky warm cream navbar */}
      <header className="sticky top-0 z-30 h-16 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <KemasMark size={28} />
            <span className="font-heading text-[18px] font-bold tracking-[-0.03em]">Kemas</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-[13px] font-medium text-[var(--ink-secondary)]">
            <a href="#workflow" className="hover:text-[var(--ink-primary)]">
              How It Works
            </a>
            <a href="#specialists" className="hover:text-[var(--ink-primary)]">
              Anti-Fraud
            </a>
            <a href="#comparison" className="hover:text-[var(--ink-primary)]">
              Logistics
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>
            <Button size="sm" onClick={handleDemoEnter}>
              Try Demo Store
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setNavOpen(true)}
            aria-label="Open menu"
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] cursor-pointer"
          >
            <Menu className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16">
        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[calc(100dvh-112px)] py-4">
          <div className="lg:col-span-6 space-y-5 min-w-0">
            <Badge variant="amber">Kabupaten Banyumas · Safe Supply Organizer</Badge>
            <h1 className="font-heading text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[var(--ink-primary)]">
              Safe bahan pokok restocking for warungs.
            </h1>
            <p className="text-[14px] leading-[1.5] text-[var(--ink-secondary)] max-w-[52ch]">
              Track daily pantry stock, split orders across verified local suppliers, catch 2-hop
              fraud rings, and verify scale weights at delivery.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button size="lg" onClick={handleDemoEnter}>
                Try Demo Store
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Button>
              <Link href="/onboarding">
                <Button variant="secondary" size="lg">
                  Setup Your Store
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 min-w-0">
            <Card className="p-5 sm:p-6 min-h-[340px] flex flex-col justify-between gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex rounded-full bg-[var(--bg-recessed)] p-1 border border-[var(--border-hairline)]">
                  {previewTabs.map((tab, idx) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActivePreview(idx)}
                      className={`rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
                        activePreview === idx
                          ? "bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-[var(--shadow-luma-sm)]"
                          : "text-[var(--ink-secondary)]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <Badge variant={currentPreview.badgeVariant}>{currentPreview.badge}</Badge>
              </div>

              <div className="divide-y divide-[var(--row-divider)]">
                {currentPreview.rows.map((row) => (
                  <div key={row.name} className="flex items-center justify-between gap-3 py-3">
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-[var(--ink-primary)] truncate">
                        {row.name}
                      </p>
                      <p className="text-[12px] text-[var(--ink-muted)] truncate">{row.meta}</p>
                    </div>
                    <span className="font-mono text-[12px] font-semibold text-[var(--ink-primary)] shrink-0">
                      {row.right}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-[12px] text-[var(--ink-muted)]">
                <span>Warung Mbak Sari · Purwokerto Timur</span>
                <span className="font-mono">SYNTHETIC DEMO DATA</span>
              </div>
            </Card>
          </div>
        </section>

        {/* Proof Strip: 4 soft tinted cards */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.07em] text-[var(--ink-muted)]">
              Demo Workspace Metrics
            </span>
            <Badge variant="neutral">SYNTHETIC DEMO DATA</Badge>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card variant="callout" tone="olive" className="p-5">
              <p className="font-heading text-[28px] font-bold leading-[1.1] tracking-[-0.025em]">3</p>
              <p className="text-[13px] font-medium text-[var(--olive-text)] mt-1">
                Verified Local Vendors
              </p>
            </Card>
            <Card variant="callout" tone="berry" className="p-5">
              <p className="font-mono text-[24px] sm:text-[28px] font-bold leading-[1.1]">Rp 1,85jt</p>
              <p className="text-[13px] font-medium text-[var(--berry-text)] mt-1">
                Blocked Trap Value
              </p>
            </Card>
            <Card variant="callout" tone="amber" className="p-5">
              <p className="font-heading text-[28px] font-bold leading-[1.1] tracking-[-0.025em]">3 SKUs</p>
              <p className="text-[13px] font-medium text-[var(--amber-text)] mt-1">
                Items Below Par
              </p>
            </Card>
            <Card variant="callout" tone="indigo" className="p-5">
              <p className="font-mono text-[28px] font-bold leading-[1.1]">6.8%</p>
              <p className="text-[13px] font-medium text-[var(--indigo-text)] mt-1">
                Avg. Split Savings
              </p>
            </Card>
          </div>
        </section>

        {/* Asymmetric 4-specialist bento grid (7/5 then 5/7) */}
        <section id="specialists" className="space-y-5">
          <div className="max-w-xl">
            <h2 className="font-heading text-[28px] font-bold leading-[1.2] tracking-[-0.025em]">
              Four practical tools for daily warung supply
            </h2>
            <p className="text-[14px] text-[var(--ink-secondary)] mt-1.5">
              Designed for Indonesian warung sembako and small cafés buying bahan pokok every morning.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <Card className="lg:col-span-7 p-6 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-[var(--amber-soft)] text-[var(--amber-text)]">
                  <Package className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <Badge variant="amber">Daily Burn Rate</Badge>
              </div>
              <div>
                <h3 className="font-heading text-[16px] font-semibold">Bahan Baku Pantry Organizer</h3>
                <p className="text-[14px] text-[var(--ink-secondary)] mt-1">
                  Track Beras SPHP, MINYAKITA, Gula Curah, and Telur against regional HET/HAP caps.
                </p>
              </div>
            </Card>

            <Card className="lg:col-span-5 p-6 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-[var(--olive-soft)] text-[var(--olive-text)]">
                  <Split className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <Badge variant="olive">Split Orders</Badge>
              </div>
              <div>
                <h3 className="font-heading text-[16px] font-semibold">Cheapest Safe Sourcing</h3>
                <p className="text-[14px] text-[var(--ink-secondary)] mt-1">
                  Compare split-basket COD offers from verified Banyumas distributors.
                </p>
              </div>
            </Card>

            <Card className="lg:col-span-5 p-6 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-[var(--berry-soft)] text-[var(--berry-text)]">
                  <ShieldAlert className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <Badge variant="berry">2-Hop Graph</Badge>
              </div>
              <div>
                <h3 className="font-heading text-[16px] font-semibold">Anti-Fraud &amp; Nota X-Ray</h3>
                <p className="text-[14px] text-[var(--ink-secondary)] mt-1">
                  Catch recycled WhatsApp numbers, DP_100 traps, and edited nota photos.
                </p>
              </div>
            </Card>

            <Card className="lg:col-span-7 p-6 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-[var(--indigo-soft)] text-[var(--indigo-text)]">
                  <Truck className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <Badge variant="indigo">Weigh-In Gate</Badge>
              </div>
              <div>
                <h3 className="font-heading text-[16px] font-semibold">Resi &amp; Short-Weight Audit</h3>
                <p className="text-[14px] text-[var(--ink-secondary)] mt-1">
                  Flag resi detours, benchmark ongkir rates, and record actual scale weight on delivery.
                </p>
              </div>
            </Card>
          </div>
        </section>

        {/* 3-Step Strip updating 1 single preview panel */}
        <section id="workflow" className="space-y-5">
          <h2 className="font-heading text-[28px] font-bold leading-[1.2] tracking-[-0.025em]">
            How a morning restock works
          </h2>
          <Card className="p-5 sm:p-6 space-y-5">
            <div className="inline-flex flex-wrap gap-1.5 rounded-full bg-[var(--bg-recessed)] p-1 border border-[var(--border-hairline)]">
              {workflowSteps.map((step, idx) => (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                    activeStep === idx
                      ? "bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-[var(--shadow-luma-sm)]"
                      : "text-[var(--ink-secondary)]"
                  }`}
                >
                  <span className="font-mono mr-1.5">{step.step}</span>
                  {step.short}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-7 space-y-2">
                <h3 className="font-heading text-[20px] font-bold">{currentStep.title}</h3>
                <p className="text-[14px] leading-[1.5] text-[var(--ink-secondary)]">
                  {currentStep.desc}
                </p>
              </div>
              <div className="lg:col-span-5">
                <Card variant="well" className="p-4 flex items-center justify-between gap-3">
                  <span className="text-[12px] font-semibold text-[var(--ink-secondary)]">
                    Live Output
                  </span>
                  <span className="font-mono text-[12px] font-semibold text-[var(--ink-primary)]">
                    {currentStep.readout}
                  </span>
                </Card>
              </div>
            </div>
          </Card>
        </section>

        {/* Before / After split */}
        <section id="comparison" className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Card variant="callout" tone="berry" className="p-6 space-y-3">
            <div className="flex items-center gap-2 text-[var(--berry-text)]">
              <AlertTriangle className="h-4 w-4" strokeWidth={1.75} />
              <span className="text-[11px] font-semibold uppercase tracking-[0.07em]">
                Without Protection
              </span>
            </div>
            <h3 className="font-heading text-[18px] font-bold">
              Blind DP_100 transfers &amp; short-weight sacks
            </h3>
            <ul className="space-y-2 text-[14px] text-[var(--ink-secondary)]">
              <li>Chasing cheap WhatsApp promos without 2-hop checks</li>
              <li>Overpaying ongkir or missing resi route detours</li>
              <li>Discovering 47.5 kg on a 50 kg sack too late</li>
            </ul>
          </Card>

          <Card variant="callout" tone="olive" className="p-6 space-y-3">
            <div className="flex items-center gap-2 text-[var(--olive-text)]">
              <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} />
              <span className="text-[11px] font-semibold uppercase tracking-[0.07em]">
                With Kemas
              </span>
            </div>
            <h3 className="font-heading text-[18px] font-bold">
              Verified COD splits &amp; scale-checked receiving
            </h3>
            <ul className="space-y-2 text-[14px] text-[var(--ink-secondary)]">
              <li>2-hop syndicate graph &amp; nota ELA check before paying</li>
              <li>Split orders across Green-rated Banyumas suppliers</li>
              <li>Weigh-in claims update inventory &amp; Exact-Weight %</li>
            </ul>
          </Card>
        </section>

        {/* Deep-olive closing CTA */}
        <section className="rounded-[24px] bg-[var(--brand-parcel)] text-[var(--bg-canvas)] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-[var(--olive-fill)]">
              <Scale className="h-4 w-4" strokeWidth={1.75} />
              Ready to test in browser
            </div>
            <h2 className="font-heading text-[28px] font-bold leading-[1.2] text-white">
              Open the Warung Mbak Sari demo workspace
            </h2>
            <p className="text-[14px] text-[var(--olive-border)]">
              Data contoh Banyumas stored locally in your browser. Zero external setup.
            </p>
          </div>
          <Button size="lg" onClick={handleDemoEnter} className="shrink-0">
            Try Demo Store
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Button>
        </section>
      </main>

      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-bento)] py-8">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[var(--ink-muted)]">
          <div className="flex items-center gap-2">
            <KemasMark size={22} />
            <span className="font-semibold text-[var(--ink-primary)]">Kemas</span>
            <span>· Safe Supply Organizer · Data contoh Banyumas</span>
          </div>
          <span className="font-mono">SYNTHETIC DEMO DATA</span>
        </div>
      </footer>

      <Sheet open={navOpen} onOpenChange={setNavOpen}>
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle>Kemas Navigation</SheetTitle>
          </SheetHeader>
          <div className="mt-6 space-y-3">
            <a
              href="#workflow"
              onClick={() => setNavOpen(false)}
              className="block py-2 text-[14px] font-medium text-[var(--ink-primary)]"
            >
              How It Works
            </a>
            <a
              href="#specialists"
              onClick={() => setNavOpen(false)}
              className="block py-2 text-[14px] font-medium text-[var(--ink-primary)]"
            >
              Anti-Fraud
            </a>
            <a
              href="#comparison"
              onClick={() => setNavOpen(false)}
              className="block py-2 text-[14px] font-medium text-[var(--ink-primary)]"
            >
              Logistics
            </a>
            <div className="pt-4 border-t border-[var(--border-hairline)] space-y-2.5">
              <Link href="/login" className="block" onClick={() => setNavOpen(false)}>
                <Button variant="secondary" className="w-full">
                  Sign In
                </Button>
              </Link>
              <Button
                className="w-full"
                onClick={() => {
                  setNavOpen(false);
                  handleDemoEnter();
                }}
              >
                Try Demo Store
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
