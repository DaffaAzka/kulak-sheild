"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownUp,
  ArrowRight,
  BadgeCheck,
  Camera,
  CircleAlert,
  FileImage,
  PackageSearch,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { useAppState } from "@/src/lib/store";
import { formatIDR } from "@/src/lib/format";

const scenarios = [
  { id: "basket", label: "Restock basket", detail: "Low stock · 3 essentials" },
  { id: "freight", label: "Hidden freight", detail: "Compare delivered prices" },
  { id: "nota", label: "Nota & photo", detail: "Check seller evidence" },
] as const;

const offers = [
  {
    supplierId: "sup-sriwijaya",
    item: "Beras SPHP",
    quote: "50 kg · Rp 12.400/kg",
    freight: 15000,
    terms: "COD · tempo 7 hari",
    risk: 14,
    status: "Trusted",
    detail: "Below HET · 12 completed orders",
    href: "/suppliers/sup-sriwijaya",
  },
  {
    supplierId: "sup-makmur",
    item: "Gula curah",
    quote: "10 kg · Rp 16.900/kg",
    freight: 12000,
    terms: "COD · transfer after check",
    risk: 18,
    status: "Trusted",
    detail: "Below HAP · 6 completed orders",
    href: "/suppliers/sup-makmur",
  },
  {
    supplierId: "sup-amanah",
    item: "Minyakita",
    quote: "24 L · Rp 12.200/L",
    freight: 20000,
    terms: "Full transfer before dispatch",
    risk: 94,
    status: "Blocked",
    detail: "Reused nota photo · linked complaint",
    href: "/sourcing/investigations/INV-2026-0412",
  },
  {
    supplierId: "sup-berkahjaya",
    item: "Minyakita",
    quote: "24 L · Rp 12.800/L",
    freight: 20000,
    terms: "100% DP · pickup unavailable",
    risk: 46,
    status: "Probe needed",
    detail: "New account · verify terms before payment",
    href: "/sourcing/probe/sup-berkahjaya",
  },
] as const;

export default function SourcingPage() {
  const { state } = useAppState();
  const [scenario, setScenario] = useState<(typeof scenarios)[number]["id"]>("basket");
  const [search, setSearch] = useState("");
  const [auditRunning, setAuditRunning] = useState(false);
  const [auditComplete, setAuditComplete] = useState(false);
  const [progress, setProgress] = useState(0);
  const [evidenceName, setEvidenceName] = useState("");

  useEffect(() => {
    if (!auditRunning) return;
    const timer = window.setInterval(() => {
      setProgress((current) => {
        const next = Math.min(current + 8, 100);
        if (next === 100) {
          window.clearInterval(timer);
          setAuditRunning(false);
          setAuditComplete(true);
        }
        return next;
      });
    }, 140);
    return () => window.clearInterval(timer);
  }, [auditRunning]);

  const visibleOffers = useMemo(() => {
    const term = search.trim().toLowerCase();
    return offers.filter((offer) => {
      const supplier = state.suppliers.find((item) => item.id === offer.supplierId);
      return `${supplier?.name ?? ""} ${offer.item} ${offer.terms}`.toLowerCase().includes(term);
    });
  }, [search, state.suppliers]);

  const activeScenario = scenarios.find((item) => item.id === scenario) ?? scenarios[0];

  const runAudit = () => {
    setProgress(4);
    setAuditComplete(false);
    setAuditRunning(true);
  };

  return (
    <main className="space-y-4">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="mb-1 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--olive-text)]">
            <Sparkles size={14} />
            Kemas sourcing desk
          </div>
          <h1 className="m-0 text-[25px] font-bold tracking-[-0.04em]">Buy with a clearer picture.</h1>
          <p className="mb-0 mt-1 text-[13px] text-[var(--ink-muted)]">
            Compare the whole basket, verify evidence, and keep risky offers out of your order.
          </p>
        </div>
        <span className="badge badge-agent">LOCAL DEMO · NO SUPPLIER CONTACT</span>
      </header>

      <section className="luma-hero-card grid gap-4 p-4 md:grid-cols-[1.4fr_.8fr] md:items-center md:p-5">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
            <PackageSearch size={14} /> Restock mandate
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              ["Beras SPHP", "50 kg"],
              ["Minyakita", "24 L"],
              ["Gula curah", "10 kg"],
            ].map(([name, qty]) => (
              <div key={name} className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2">
                <div className="text-[11px] text-[var(--ink-muted)]">{name}</div>
                <div className="mono mt-0.5 text-[13px] font-bold">{qty}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[11px] text-[var(--ink-secondary)]">
            <span><b className="text-[var(--ink-primary)]">Budget</b> · Rp 1.200.000</span>
            <span><b className="text-[var(--ink-primary)]">Drop-off</b> · {state.kecamatan}</span>
            <span><b className="text-[var(--ink-primary)]">For</b> · {state.storeName}</span>
          </div>
        </div>

        <label className="flex min-h-[106px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--olive-border)] bg-[var(--olive-soft)] px-4 py-3 text-center transition hover:border-[var(--olive)]">
          <input
            type="file"
            accept="image/*,.pdf"
            className="sr-only"
            onChange={(event) => setEvidenceName(event.target.files?.[0]?.name ?? "")}
          />
          <FileImage size={19} className="text-[var(--olive-text)]" />
          <span className="mt-1 text-[12px] font-bold">{evidenceName || "Add a nota or product photo"}</span>
          <span className="mt-0.5 text-[10px] text-[var(--ink-muted)]">Saved in this demo only · image or PDF</span>
        </label>
      </section>

      <section className="grid gap-3 lg:grid-cols-[1fr_1.15fr]">
        <div className="luma-panel p-3 md:p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div>
              <div className="text-[13px] font-bold">Choose an audit lens</div>
              <div className="mt-0.5 text-[11px] text-[var(--ink-muted)]">The offer list stays local and simulated.</div>
            </div>
            <span className="badge badge-safe"><ShieldCheck size={12} /> Private</span>
          </div>
          <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {scenarios.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setScenario(option.id)}
                className={`rounded-xl border p-3 text-left transition ${
                  scenario === option.id
                    ? "border-[var(--olive-border)] bg-[var(--olive-soft)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:bg-[var(--bg-hover)]"
                }`}
              >
                <span className="block text-[12px] font-bold">{option.label}</span>
                <span className="mt-1 block text-[10px] text-[var(--ink-muted)]">{option.detail}</span>
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[var(--bg-canvas)] px-3 py-2.5">
            <div className="flex items-center gap-2">
              <Camera size={15} className="text-[var(--olive-text)]" />
              <div>
                <div className="text-[11px] font-bold">{activeScenario.label}</div>
                <div className="text-[10px] text-[var(--ink-muted)]">HET/HAP · supplier graph · delivery terms</div>
              </div>
            </div>
            <button type="button" className="btn btn-primary" onClick={runAudit} disabled={auditRunning}>
              <Play size={14} />
              {auditRunning ? "Checking offers…" : auditComplete ? "Run again" : "Run local audit"}
            </button>
          </div>
        </div>

        <div className="grid gap-2 sm:grid-cols-3">
          {[
            { title: "Price & HET/HAP", desc: "Basket prices against local ceilings", icon: ArrowDownUp, color: "var(--olive-text)" },
            { title: "Supplier links", desc: "Phone, bank, image & complaint signals", icon: ShieldCheck, color: "var(--indigo)" },
            { title: "Freight & terms", desc: "Delivered cost and payment pressure", icon: Truck, color: "var(--amber-ink)" },
          ].map(({ title, desc, icon: Icon, color }) => (
            <article key={title} className="luma-panel flex min-h-[104px] flex-col justify-between p-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold">{title}</span>
                <Icon size={15} style={{ color }} />
              </div>
              <div>
                <div className="h-1.5 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                  <div
                    className="h-full rounded-full bg-[var(--olive)] transition-[width] duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="mt-2 flex justify-between gap-2 text-[10px] text-[var(--ink-muted)]">
                  <span>{auditComplete ? "Complete" : auditRunning ? "Analyzing…" : desc}</span>
                  <span className="mono shrink-0">{progress}%</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="luma-panel overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-4 py-3">
          <div>
            <div className="flex items-center gap-2 text-[14px] font-bold">
              Live offer board
              <span className="badge badge-danger"><CircleAlert size={12} /> 2 offers need attention</span>
            </div>
            <div className="mt-1 text-[11px] text-[var(--ink-muted)]">Landed quotes for the current restock basket</div>
          </div>
          <label className="flex h-9 min-w-[210px] items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-[var(--ink-muted)]">
            <Search size={14} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="min-w-0 flex-1 bg-transparent text-[12px] text-[var(--ink-primary)] outline-none"
              placeholder="Find an offer"
              aria-label="Search supplier offers"
            />
          </label>
        </div>

        <div className="hidden overflow-x-auto md:block">
          <table className="data-table min-w-[760px]">
            <thead>
              <tr><th>Supplier & area</th><th>Basket line</th><th>Freight</th><th>Payment terms</th><th>Risk</th><th>Review</th></tr>
            </thead>
            <tbody>
              {visibleOffers.map((offer) => {
                const supplier = state.suppliers.find((item) => item.id === offer.supplierId);
                const flagged = offer.risk >= 46;
                return (
                  <tr key={offer.supplierId}>
                    <td>
                      <div className="font-bold">{supplier?.name ?? "Local supplier"}</div>
                      <div className="mt-0.5 text-[10px] text-[var(--ink-muted)]">{supplier?.area ?? "Banyumas"}</div>
                    </td>
                    <td><div className="font-medium">{offer.item}</div><div className="mono mt-0.5 text-[10px] text-[var(--ink-secondary)]">{offer.quote}</div></td>
                    <td className="mono">{formatIDR(offer.freight)}</td>
                    <td className="max-w-[190px] whitespace-normal text-[11px]">{offer.terms}</td>
                    <td><span className={`badge mono ${offer.risk >= 90 ? "badge-danger" : flagged ? "badge-amber" : "badge-safe"}`}>{offer.risk}/100</span></td>
                    <td>
                      <Link className="btn" href={offer.href} style={{ minHeight: 30 }}>
                        {offer.status === "Probe needed" ? "Run probe" : offer.status === "Blocked" ? "View case" : "Inspect"}
                        <ArrowRight size={13} />
                      </Link>
                    </td>
                  </tr>
                );
              })}
              {visibleOffers.length === 0 && <tr><td colSpan={6} className="text-center text-[12px] text-[var(--ink-muted)]">No matching offers.</td></tr>}
            </tbody>
          </table>
        </div>

        <div className="grid gap-2 p-3 md:hidden">
          {visibleOffers.map((offer) => {
            const supplier = state.suppliers.find((item) => item.id === offer.supplierId);
            const flagged = offer.risk >= 46;
            return (
              <article key={offer.supplierId} className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-bold">{supplier?.name ?? "Local supplier"}</div>
                    <div className="mt-0.5 text-[10px] text-[var(--ink-muted)]">{supplier?.area ?? "Banyumas"} · {offer.item}</div>
                  </div>
                  <span className={`badge mono ${offer.risk >= 90 ? "badge-danger" : flagged ? "badge-amber" : "badge-safe"}`}>{offer.risk}</span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
                  <div><div className="text-[10px] text-[var(--ink-muted)]">Quote</div><div className="mono mt-0.5">{offer.quote}</div></div>
                  <div><div className="text-[10px] text-[var(--ink-muted)]">Freight</div><div className="mono mt-0.5">{formatIDR(offer.freight)}</div></div>
                </div>
                <div className="mt-2 text-[10px] text-[var(--ink-secondary)]">{offer.detail}</div>
                <Link className="btn mt-3 w-full" href={offer.href}>
                  {offer.status === "Probe needed" ? "Run safe probe" : offer.status === "Blocked" ? "Inspect evidence" : "Supplier details"}
                  <ArrowRight size={13} />
                </Link>
              </article>
            );
          })}
          {visibleOffers.length === 0 && <p className="py-5 text-center text-[12px] text-[var(--ink-muted)]">No matching offers.</p>}
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3">
          <div className="flex items-center gap-2 text-[11px] text-[var(--ink-secondary)]">
            <BadgeCheck size={15} className="text-[var(--olive-text)]" />
            2 suppliers in your trusted circle · no prepayment required
          </div>
          <Link href="/recommendations" className="btn btn-primary">
            Compare safe baskets <ArrowRight size={14} />
          </Link>
        </footer>
      </section>
    </main>
  );
}
