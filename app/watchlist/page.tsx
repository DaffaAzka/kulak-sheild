"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { Search, ShieldAlert, ShieldCheck } from "lucide-react";
import { useAppState } from "@/src/lib/store";

const filters = ["All", "LOCAL QUARANTINE", "NETWORK VERIFIED", "HOLD / REQUEST PROOF", "DISMISSED"];

function statusClass(status: string) {
  if (status === "NETWORK VERIFIED") return "badge badge-safe";
  if (status === "DISMISSED") return "badge";
  if (status === "HOLD / REQUEST PROOF") return "badge badge-amber";
  return "badge badge-danger";
}

export default function WatchlistPage() {
  const { state, dispatch } = useAppState();
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [entity, setEntity] = useState("");
  const [entityType, setEntityType] = useState("Supplier");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const rows = useMemo(() => state.watchlist.filter((entry) => {
    const matchesFilter = filter === "All" || entry.status === filter;
    const matchesSearch = `${entry.key} ${entry.type} ${entry.reason} ${entry.reporter}`.toLowerCase().includes(search.trim().toLowerCase());
    return matchesFilter && matchesSearch;
  }), [filter, search, state.watchlist]);

  function submitReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const key = entity.trim();
    const summary = reason.trim();
    if (key.length < 3) {
      setError("Enter an entity name or identifier (at least 3 characters).");
      return;
    }
    if (summary.length < 12) {
      setError("Add at least 12 characters describing the evidence.");
      return;
    }
    if (state.watchlist.some((entry) => entry.key.toLowerCase() === key.toLowerCase())) {
      setError("This entity is already on the watchlist. Search for it to see its current status.");
      return;
    }
    dispatch({
      type: "ADD_WATCHLIST",
      entry: {
        key,
        type: entityType,
        hops: 0,
        reporter: state.storeName,
        reason: summary,
        status: "LOCAL QUARANTINE",
        date: new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(new Date()),
      },
    });
    setFilter("All");
    setSearch("");
    setSuccess(`${key} is now in Local Quarantine and awaiting verification.`);
    setModal(false);
    setEntity("");
    setReason("");
    setError("");
  }

  return (
    <div className="space-y-4">
      <section className="luma-hero-card p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.14em] text-[var(--danger-ink)]"><ShieldAlert size={14} /> Community safety</div>
            <h1 className="m-0 text-2xl font-extrabold tracking-[-.04em] md:text-[30px]">Syndicate watchlist</h1>
            <p className="mb-0 mt-2 max-w-xl text-sm text-[var(--ink-muted)]">Reports stay local until a moderator verifies them. Search the network and review every status change.</p>
          </div>
          <button type="button" className="btn btn-primary" onClick={() => { setModal(true); setError(""); }}><ShieldAlert size={15} /> Submit a report</button>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2 md:grid-cols-3">
          {[
            ["Local quarantine", state.watchlist.filter((entry) => entry.status === "LOCAL QUARANTINE").length],
            ["Network verified", state.watchlist.filter((entry) => entry.status === "NETWORK VERIFIED").length],
            ["Needs review", state.watchlist.filter((entry) => entry.status === "HOLD / REQUEST PROOF").length],
          ].map(([label, count]) => <div key={label} className="rounded-[13px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3"><div className="text-[11px] text-[var(--ink-muted)]">{label}</div><div className="mono mt-1 text-xl font-extrabold">{count}</div></div>)}
        </div>
      </section>

      {success && <div role="status" className="flex items-center gap-2 rounded-[12px] border border-[var(--safe-border)] bg-[var(--safe-bg)] p-3 text-sm font-semibold text-[var(--safe-ink)]"><ShieldCheck size={16} />{success}<button type="button" className="ml-auto text-xs underline" onClick={() => setSuccess("")}>Dismiss</button></div>}

      <section className="luma-panel p-3 md:p-4">
        <div className="flex flex-col gap-3">
          <label className="flex h-10 items-center gap-2 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-[var(--ink-muted)]"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search entity, report, or reporter" className="w-full bg-transparent text-sm text-[var(--ink-primary)] outline-none placeholder:text-[var(--ink-muted)]" /></label>
          <div className="flex gap-1 overflow-x-auto pb-1" aria-label="Filter watchlist">
            {filters.map((value) => {
              const label = value === "All" ? value : value.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
              return <button key={value} type="button" onClick={() => setFilter(value)} className={`btn shrink-0 !min-h-8 !px-3 !text-xs ${filter === value ? "btn-primary" : ""}`}>{label}</button>;
            })}
          </div>
        </div>

        <div className="mt-3 hidden overflow-hidden rounded-[12px] border border-[var(--border-hairline)] md:block"><div className="table-wrap"><table className="data-table">
          <thead><tr><th>Entity</th><th>Type</th><th>Network hops</th><th>Reported by</th><th>Evidence summary</th><th>Status</th><th>Reported</th></tr></thead>
          <tbody>{rows.map((entry) => <tr key={entry.key}>
            <td className="font-bold">{entry.key}</td><td>{entry.type}</td><td className="mono">{entry.hops}</td><td>{entry.reporter}</td><td className="max-w-[250px] truncate">{entry.reason}</td><td><span className={statusClass(entry.status)}>{entry.status}</span></td><td className="text-xs">{entry.date}</td>
          </tr>)}</tbody>
        </table></div></div>
        <div className="mt-3 grid gap-2 md:hidden">
          {rows.map((entry) => <article key={entry.key} className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
            <div className="flex items-start justify-between gap-2"><div className="min-w-0"><h2 className="m-0 truncate text-sm font-bold">{entry.key}</h2><p className="mb-0 mt-1 text-xs text-[var(--ink-muted)]">{entry.type} · {entry.hops} network hops</p></div><span className={statusClass(entry.status)}>{entry.status}</span></div>
            <p className="mb-0 mt-3 text-xs leading-relaxed text-[var(--ink-secondary)]">{entry.reason}</p>
            <div className="mt-3 flex flex-wrap justify-between gap-2 border-t border-[var(--border-hairline)] pt-3 text-[10px] text-[var(--ink-muted)]"><span>Reported by {entry.reporter}</span><span>{entry.date}</span></div>
          </article>)}
        </div>
        {rows.length === 0 && <div className="rounded-[14px] border border-dashed border-[var(--border-strong)] p-8 text-center"><strong className="text-sm">No reports found</strong><p className="mb-0 mt-1 text-xs text-[var(--ink-muted)]">Change the filter or search, or submit a new report.</p></div>}
        <div className="mt-3 border-t border-[var(--border-hairline)] pt-3 text-[11px] text-[var(--ink-muted)]"><Link href="/moderation" className="font-semibold text-[var(--olive-text)] no-underline hover:underline">Moderation queue →</Link><span className="ml-2">Only verified moderators can publish network-wide status updates.</span></div>
      </section>

      {modal && <div className="fixed inset-0 z-[100] grid place-items-center bg-black/35 p-3" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(false); }}>
        <form onSubmit={submitReport} className="luma-hero-card w-full max-w-lg p-5 md:p-6">
          <div className="flex items-start justify-between gap-3"><div><h2 className="m-0 text-lg font-extrabold">Submit a fraud report</h2><p className="mb-0 mt-1 text-xs text-[var(--ink-muted)]">Local quarantine is immediate; network verification is a separate moderator action.</p></div><span className="badge badge-amber">Private report</span></div>
          <label htmlFor="report-entity" className="mt-4 block text-xs font-semibold">Entity name or identifier
            <input id="report-entity" value={entity} onChange={(event) => { setEntity(event.target.value); setError(""); }} maxLength={120} placeholder="Supplier, phone, bank account…" className="mt-1.5 h-10 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-sm outline-none focus:border-[var(--olive)]" />
          </label>
          <label htmlFor="report-type" className="mt-3 block text-xs font-semibold">Entity type
            <select id="report-type" value={entityType} onChange={(event) => setEntityType(event.target.value)} className="mt-1.5 h-10 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-sm outline-none focus:border-[var(--olive)]"><option>Supplier</option><option>Phone / WhatsApp</option><option>Bank account</option><option>Other</option></select>
          </label>
          <label htmlFor="report-reason" className="mt-3 block text-xs font-semibold">Evidence summary
            <textarea id="report-reason" rows={3} value={reason} onChange={(event) => { setReason(event.target.value); setError(""); }} maxLength={500} placeholder="Describe what happened and why it is suspicious…" className="mt-1.5 w-full resize-y rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3 text-sm outline-none focus:border-[var(--olive)]" />
          </label>
          {error && <p role="alert" className="mb-0 mt-2 text-xs text-[var(--danger-ink)]">{error}</p>}
          <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end"><button type="button" className="btn" onClick={() => setModal(false)}>Cancel</button><button type="submit" className="btn btn-primary">Submit local report</button></div>
        </form>
      </div>}
    </div>
  );
}
