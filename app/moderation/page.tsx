"use client";

import { useState } from "react";
import { Check, CircleAlert, ShieldCheck, X } from "lucide-react";
import { useAppState } from "@/src/lib/store";

const baselines = [
  { commodity: "Beras SPHP", ceilingType: "HET", ceiling: "Rp 12.500", market: "Rp 12.571", updated: "27 Dec 2026" },
  { commodity: "Minyakita", ceilingType: "HET", ceiling: "Rp 15.700", market: "Rp 15.800", updated: "27 Dec 2026" },
  { commodity: "Gula curah", ceilingType: "HAP", ceiling: "Rp 17.500", market: "Rp 17.200", updated: "26 Dec 2026" },
  { commodity: "Cabai rawit", ceilingType: "HAP", ceiling: "Rp 57.000", market: "Rp 66.100", updated: "26 Dec 2026" },
];

export default function ModerationPage() {
  const { state, dispatch } = useAppState();
  const [tab, setTab] = useState("Review queue");
  const [feedback, setFeedback] = useState("");
  const pending = state.watchlist.filter((entry) => entry.status === "LOCAL QUARANTINE" || entry.status === "HOLD / REQUEST PROOF");
  const resolved = state.watchlist.filter((entry) => entry.status === "NETWORK VERIFIED" || entry.status === "DISMISSED");

  function updateStatus(key: string, status: string) {
    dispatch({ type: "UPDATE_WATCHLIST_STATUS", key, status });
    setFeedback(`${key}: status updated to ${status.toLowerCase()}.`);
  }

  return (
    <div className="space-y-4">
      {state.role !== "Moderator" && <section className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--agent-border)] bg-[var(--agent-bg)] p-4">
        <div><div className="text-sm font-bold">Buyer preview</div><p className="mb-0 mt-1 text-xs text-[var(--ink-muted)]">Switch roles to review reports and apply moderation decisions.</p></div>
        <button type="button" className="btn btn-primary" onClick={() => dispatch({ type: "SET_ROLE", role: "Moderator" })}>Switch to moderator</button>
      </section>}

      <section className="luma-hero-card p-5 md:p-6">
        <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.14em] text-[var(--indigo)]"><ShieldCheck size={14} /> Trust & safety</div>
        <h1 className="m-0 text-2xl font-extrabold tracking-[-.04em] md:text-[30px]">Moderation center</h1>
        <p className="mb-0 mt-2 max-w-xl text-sm text-[var(--ink-muted)]">Review local quarantines, request more proof, or publish verified findings to the shared network.</p>
        <div className="mt-5 grid grid-cols-2 gap-2 md:grid-cols-4">
          {[
            ["Network nodes", "142"],
            ["Linked signals", "218"],
            ["Active rings", "4"],
            ["Pending reports", pending.length],
          ].map(([label, value]) => <div key={label} className="rounded-[13px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3"><div className="text-[11px] text-[var(--ink-muted)]">{label}</div><div className="mono mt-1 text-xl font-extrabold">{value}</div></div>)}
        </div>
      </section>

      {feedback && <div role="status" className="flex items-center gap-2 rounded-[12px] border border-[var(--safe-border)] bg-[var(--safe-bg)] p-3 text-xs font-semibold text-[var(--safe-ink)]"><Check size={15} />{feedback}<button type="button" className="ml-auto underline" onClick={() => setFeedback("")}>Dismiss</button></div>}

      <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Moderation tools">
        {["Review queue", "Resolved reports", "HET / HAP baselines"].map((value) => <button key={value} type="button" role="tab" aria-selected={tab === value} onClick={() => setTab(value)} className={`btn shrink-0 !min-h-9 ${tab === value ? "btn-primary" : ""}`}>{value}</button>)}
      </div>

      {tab === "HET / HAP baselines" ? <section className="luma-panel p-3 md:p-4">
        <div className="mb-3"><h2 className="m-0 text-base font-bold">Price baseline snapshots</h2><p className="mb-0 mt-1 text-xs text-[var(--ink-muted)]">Reference thresholds for the local demo. Updates are not enabled in this preview.</p></div>
        <div className="hidden overflow-hidden rounded-[12px] border border-[var(--border-hairline)] md:block"><div className="table-wrap"><table className="data-table">
          <thead><tr><th>Commodity</th><th>Ceiling type</th><th>Ceiling price</th><th>Market average</th><th>Updated</th></tr></thead>
          <tbody>{baselines.map((row) => <tr key={row.commodity}><td className="font-semibold">{row.commodity}</td><td><span className="badge badge-agent">{row.ceilingType}</span></td><td className="mono">{row.ceiling}</td><td className="mono">{row.market}</td><td className="text-xs">{row.updated}</td></tr>)}</tbody>
        </table></div></div>
        <div className="grid gap-2 md:hidden">{baselines.map((row) => <article key={row.commodity} className="rounded-[12px] border border-[var(--border-hairline)] p-3"><div className="flex items-center justify-between gap-2"><strong className="text-sm">{row.commodity}</strong><span className="badge badge-agent">{row.ceilingType}</span></div><div className="mt-3 grid grid-cols-2 gap-3 text-xs"><div><span className="text-[var(--ink-muted)]">Ceiling</span><div className="mono mt-1">{row.ceiling}</div></div><div><span className="text-[var(--ink-muted)]">Market avg</span><div className="mono mt-1">{row.market}</div></div></div></article>)}</div>
      </section> : <section className="luma-panel p-3 md:p-4">
        {tab === "Review queue" && <div className="mb-3"><h2 className="m-0 text-base font-bold">Reports to review</h2><p className="mb-0 mt-1 text-xs text-[var(--ink-muted)]">Local-only reports need verification before they are shared across the network.</p></div>}
        {tab === "Resolved reports" && <div className="mb-3"><h2 className="m-0 text-base font-bold">Resolved reports</h2><p className="mb-0 mt-1 text-xs text-[var(--ink-muted)]">Network-verified and dismissed reports.</p></div>}
        <div className="grid gap-3 lg:grid-cols-2">
          {(tab === "Review queue" ? pending : resolved).map((entry) => <article key={entry.key} className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
            <div className="flex flex-wrap items-start justify-between gap-3"><div className="min-w-0"><div className="text-[10px] font-bold uppercase tracking-[.1em] text-[var(--ink-muted)]">{entry.type} · {entry.hops} network hops</div><h3 className="mb-0 mt-1 truncate text-base font-bold">{entry.key}</h3></div><span className={`badge ${entry.status === "NETWORK VERIFIED" ? "badge-safe" : entry.status === "DISMISSED" ? "" : entry.status === "HOLD / REQUEST PROOF" ? "badge-amber" : "badge-danger"}`}>{entry.status}</span></div>
            <div className="mt-3 rounded-[11px] bg-[var(--bg-subtle)] p-3"><div className="text-[10px] font-bold uppercase tracking-wide text-[var(--ink-muted)]">Evidence summary</div><p className="mb-0 mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">{entry.reason}</p></div>
            <div className="mt-3 flex flex-wrap justify-between gap-2 text-[10px] text-[var(--ink-muted)]"><span>Reported by {entry.reporter}</span><span>{entry.date}</span></div>
            {tab === "Review queue" && <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
              <button type="button" disabled={state.role !== "Moderator"} className="btn btn-primary !min-h-9 disabled:cursor-not-allowed disabled:opacity-45" onClick={() => updateStatus(entry.key, "NETWORK VERIFIED")}><ShieldCheck size={14} /> Verify</button>
              <button type="button" disabled={state.role !== "Moderator"} className="btn btn-amber !min-h-9 disabled:cursor-not-allowed disabled:opacity-45" onClick={() => updateStatus(entry.key, "HOLD / REQUEST PROOF")}><CircleAlert size={14} /> Request proof</button>
              <button type="button" disabled={state.role !== "Moderator"} className="btn !min-h-9 disabled:cursor-not-allowed disabled:opacity-45" onClick={() => updateStatus(entry.key, "DISMISSED")}><X size={14} /> Dismiss</button>
            </div>}
          </article>)}
        </div>
        {(tab === "Review queue" ? pending : resolved).length === 0 && <div className="rounded-[14px] border border-dashed border-[var(--border-strong)] p-8 text-center"><div className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-[var(--safe-bg)] text-[var(--safe-ink)]"><Check size={18} /></div><strong className="mt-3 block text-sm">{tab === "Review queue" ? "Queue is clear" : "No resolved reports yet"}</strong><p className="mb-0 mt-1 text-xs text-[var(--ink-muted)]">{tab === "Review queue" ? "New local reports will appear here." : "Verified or dismissed reports will appear here."}</p></div>}
      </section>}
    </div>
  );
}
