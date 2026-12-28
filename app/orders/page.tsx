"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, PackageCheck, Search, Truck } from "lucide-react";
import { useAppState } from "@/src/lib/store";
import { formatIDR } from "@/src/lib/format";

const filters = ["All", "In Transit", "Pending Weigh-In", "Completed", "Disputed"];

function statusClass(status: string) {
  if (status === "Completed") return "badge badge-safe";
  if (status === "Disputed") return "badge badge-danger";
  if (status === "In Transit") return "badge badge-agent";
  return "badge badge-amber";
}

export default function OrdersPage() {
  const { state } = useAppState();
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const visible = state.orders.filter((order) => {
    const matchesFilter = filter === "All" || order.status === filter;
    const query = search.trim().toLowerCase();
    const matchesQuery = !query || `${order.id} ${order.supplier} ${order.resi}`.toLowerCase().includes(query);
    return matchesFilter && matchesQuery;
  });

  return (
    <div className="space-y-4">
      <section className="luma-hero-card p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.14em] text-[var(--olive-text)]">
              <PackageCheck size={14} /> Procurement
            </div>
            <h1 className="m-0 text-2xl font-extrabold tracking-[-.04em] md:text-[30px]">Orders & receive</h1>
            <p className="mb-0 mt-2 max-w-xl text-sm text-[var(--ink-muted)]">Track purchase orders, verify deliveries, and keep every receipt connected to its logistics trail.</p>
          </div>
          <Link href="/recommendations" className="btn btn-primary"><span>Create an order</span><ArrowUpRight size={15} /></Link>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2 md:grid-cols-4">
          {[
            ["All orders", state.orders.length, "var(--ink-primary)"],
            ["In transit", state.orders.filter((order) => order.status === "In Transit").length, "var(--agent-ink)"],
            ["Need receiving", state.orders.filter((order) => order.status === "Pending Weigh-In").length, "var(--amber-ink)"],
            ["Need attention", state.orders.filter((order) => order.status === "Disputed").length, "var(--danger-ink)"],
          ].map(([label, value, color]) => (
            <div key={label} className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3">
              <div className="text-[11px] text-[var(--ink-muted)]">{label}</div>
              <div className="mono mt-1 text-xl font-extrabold" style={{ color: String(color) }}>{value}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="luma-panel p-3 md:p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-1 overflow-x-auto pb-1" aria-label="Filter orders">
            {filters.map((value) => (
              <button key={value} type="button" onClick={() => setFilter(value)} className={`btn shrink-0 !min-h-8 !px-3 !text-xs ${filter === value ? "btn-primary" : ""}`}>
                {value}
              </button>
            ))}
          </div>
          <label className="flex h-9 items-center gap-2 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-[var(--ink-muted)] md:w-[250px]">
            <Search size={15} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search PO or supplier" className="w-full bg-transparent text-sm text-[var(--ink-primary)] outline-none placeholder:text-[var(--ink-muted)]" />
          </label>
        </div>

        <div className="mt-3 hidden overflow-hidden rounded-[12px] border border-[var(--border-hairline)] md:block">
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Purchase order</th><th>Supplier / date</th><th>Courier / resi</th><th>Landed total</th><th>Integrity</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {visible.map((order) => (
                  <tr key={order.id}>
                    <td><Link href={`/orders/${order.id}`} className="mono font-bold text-[var(--ink-primary)] no-underline hover:underline">{order.id}</Link></td>
                    <td><strong>{order.supplier}</strong><div className="mt-1 text-[11px] text-[var(--ink-muted)]">{order.date}</div></td>
                    <td className="mono text-xs">{order.resi}</td>
                    <td className="mono font-semibold">{formatIDR(order.total)}</td>
                    <td><span className="mono text-[11px] text-[var(--ink-muted)]">NONCE KM-749</span></td>
                    <td><span className={statusClass(order.status)}>{order.status}</span></td>
                    <td><Link href={`/orders/${order.id}`} className="btn !min-h-8 !px-3 !text-xs">Details</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-3 grid gap-2 md:hidden">
          {visible.map((order) => (
            <article key={order.id} className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0"><div className="mono truncate text-sm font-bold">{order.id}</div><div className="mt-1 text-xs text-[var(--ink-muted)]">{order.date}</div></div>
                <span className={statusClass(order.status)}>{order.status}</span>
              </div>
              <div className="mt-3 flex items-center gap-2 text-sm"><Truck size={15} className="text-[var(--olive-text)]" /><span className="truncate font-semibold">{order.supplier}</span></div>
              <div className="mt-3 grid grid-cols-2 gap-3 border-t border-[var(--border-hairline)] pt-3">
                <div><div className="text-[10px] text-[var(--ink-muted)]">Resi</div><div className="mono mt-1 text-xs">{order.resi}</div></div>
                <div className="text-right"><div className="text-[10px] text-[var(--ink-muted)]">Landed total</div><div className="mono mt-1 text-xs font-bold">{formatIDR(order.total)}</div></div>
              </div>
              <Link href={`/orders/${order.id}`} className="btn mt-3 w-full !min-h-9">Open order <ArrowUpRight size={14} /></Link>
            </article>
          ))}
        </div>

        {visible.length === 0 && <div className="rounded-[14px] border border-dashed border-[var(--border-strong)] p-8 text-center"><strong className="text-sm">No matching orders</strong><p className="mb-0 mt-1 text-xs text-[var(--ink-muted)]">Try another status or search term.</p></div>}
      </section>
    </div>
  );
}
