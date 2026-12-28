"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Search, ShieldCheck, Store } from "lucide-react";
import { useAppState } from "@/src/lib/store";

const tabs = ["Trusted Circle", "All directory", "Flagged / blocked"];

export default function SuppliersPage() {
  const { state } = useAppState();
  const [tab, setTab] = useState("Trusted Circle");
  const [search, setSearch] = useState("");
  const visible = useMemo(() => state.suppliers.filter((supplier) => {
    const trusted = supplier.risk < 46;
    const matchesTab = tab === "All directory" || (tab === "Trusted Circle" ? trusted : !trusted);
    const matchesSearch = `${supplier.name} ${supplier.area}`.toLowerCase().includes(search.trim().toLowerCase());
    return matchesTab && matchesSearch;
  }), [search, state.suppliers, tab]);
  const trustedCount = state.suppliers.filter((supplier) => supplier.risk < 46).length;
  const flaggedCount = state.suppliers.length - trustedCount;

  return (
    <div className="space-y-4">
      <section className="luma-hero-card p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.14em] text-[var(--olive-text)]"><Store size={14} /> Supplier network</div>
            <h1 className="m-0 text-2xl font-extrabold tracking-[-.04em] md:text-[30px]">Suppliers & trusted circle</h1>
            <p className="mb-0 mt-2 max-w-xl text-sm text-[var(--ink-muted)]">See reliability at a glance and inspect the signals behind each supplier’s score.</p>
          </div>
          <div className="rounded-[14px] border border-[var(--olive-border)] bg-[var(--olive-soft)] p-3 text-xs text-[var(--olive-text)]"><ShieldCheck size={15} className="mr-1 inline" /><strong>{trustedCount}</strong> trusted <span className="mx-1">·</span><strong>{flaggedCount}</strong> need review</div>
        </div>
      </section>

      <section className="luma-panel p-3 md:p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-1 overflow-x-auto pb-1" aria-label="Filter suppliers">
            {tabs.map((value) => <button key={value} type="button" onClick={() => setTab(value)} className={`btn shrink-0 !min-h-8 !px-3 !text-xs ${tab === value ? "btn-primary" : ""}`}>{value}</button>)}
          </div>
          <label className="flex h-9 items-center gap-2 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-[var(--ink-muted)] md:w-[250px]"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find a supplier" className="w-full bg-transparent text-sm text-[var(--ink-primary)] outline-none placeholder:text-[var(--ink-muted)]" /></label>
        </div>

        <div className="mt-3 hidden overflow-hidden rounded-[12px] border border-[var(--border-hairline)] md:block">
          <div className="table-wrap"><table className="data-table">
            <thead><tr><th>Supplier</th><th>Area / terms</th><th>On-time</th><th>Exact weight</th><th>Completed POs</th><th>Risk score</th><th></th></tr></thead>
            <tbody>{visible.map((supplier) => <tr key={supplier.id}>
              <td><strong>{supplier.name}</strong><div className="mt-1 text-[11px] text-[var(--ink-muted)]">{supplier.status}</div></td>
              <td>{supplier.area}<div className="mt-1 text-[11px] text-[var(--ink-muted)]">{supplier.terms}</div></td>
              <td className="mono">{supplier.onTime}%</td><td className="mono">{supplier.exact}%</td><td className="mono">{supplier.orders}</td>
              <td><span className={`badge mono ${supplier.risk >= 46 ? "badge-danger" : "badge-safe"}`}>{supplier.risk}/100</span></td>
              <td><Link href={`/suppliers/${supplier.id}`} className="btn !min-h-8 !px-3 !text-xs">Inspect <ArrowUpRight size={13} /></Link></td>
            </tr>)}</tbody>
          </table></div>
        </div>

        <div className="mt-3 grid gap-2 sm:grid-cols-2 md:hidden">
          {visible.map((supplier) => <article key={supplier.id} className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
            <div className="flex items-start justify-between gap-2"><div className="min-w-0"><h2 className="m-0 truncate text-sm font-bold">{supplier.name}</h2><p className="mb-0 mt-1 truncate text-xs text-[var(--ink-muted)]">{supplier.area} · {supplier.terms}</p></div><span className={`badge mono ${supplier.risk >= 46 ? "badge-danger" : "badge-safe"}`}>{supplier.risk}/100</span></div>
            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[var(--border-hairline)] pt-3 text-center">
              {[["On-time", `${supplier.onTime}%`], ["Exact weight", `${supplier.exact}%`], ["Orders", supplier.orders]].map(([label, value]) => <div key={label}><div className="text-[10px] text-[var(--ink-muted)]">{label}</div><div className="mono mt-1 text-sm font-bold">{value}</div></div>)}
            </div>
            <div className="mt-3 flex gap-2"><Link href="/recommendations" className="btn flex-1 !min-h-9 !text-xs">Build an order</Link><Link href={`/suppliers/${supplier.id}`} className="btn btn-primary flex-1 !min-h-9 !text-xs">Inspect supplier</Link></div>
          </article>)}
        </div>

        {visible.length === 0 && <div className="rounded-[14px] border border-dashed border-[var(--border-strong)] p-8 text-center"><strong className="text-sm">No suppliers match</strong><p className="mb-0 mt-1 text-xs text-[var(--ink-muted)]">Try another filter or search term.</p></div>}
      </section>
    </div>
  );
}
