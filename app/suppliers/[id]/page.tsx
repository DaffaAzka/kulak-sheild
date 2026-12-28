"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useParams } from "next/navigation";
import { ArrowLeft, CircleAlert, ShieldCheck, TriangleAlert } from "lucide-react";
import { useAppState } from "@/src/lib/store";

export default function SupplierDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { state, dispatch } = useAppState();
  const supplier = state.suppliers.find((candidate) => candidate.id === id);
  const [reportOpen, setReportOpen] = useState(false);
  const [evidence, setEvidence] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function submitReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const description = evidence.trim();
    if (description.length < 12) {
      setError("Add at least 12 characters describing the evidence.");
      return;
    }
    if (state.watchlist.some((entry) => entry.key.toLowerCase() === supplier?.name.toLowerCase())) {
      setError("This supplier is already on your watchlist. Open the existing report to review it.");
      return;
    }
    dispatch({
      type: "ADD_WATCHLIST",
      entry: {
        key: supplier!.name,
        type: "Supplier",
        hops: 0,
        reporter: state.storeName,
        reason: description,
        status: "LOCAL QUARANTINE",
        date: new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(new Date()),
      },
    });
    setEvidence("");
    setReportOpen(false);
    setSuccess(`${supplier!.name} has been added to Local Quarantine for review.`);
  }

  if (!supplier) {
    return (
      <div className="mx-auto max-w-xl py-12">
        <section className="luma-hero-card p-6 text-center md:p-9">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[var(--amber-bg)] text-[var(--amber-ink)]"><CircleAlert size={22} /></div>
          <h1 className="mb-2 mt-4 text-xl font-extrabold">Supplier not found</h1>
          <p className="mt-0 text-sm text-[var(--ink-muted)]">This supplier may no longer be in your directory.</p>
          <Link href="/suppliers" className="btn btn-primary mt-2"><ArrowLeft size={15} /> Back to suppliers</Link>
        </section>
      </div>
    );
  }

  const reliability = [
    ["On-time delivery", `${supplier.onTime}%`],
    ["Exact-weight rate", `${supplier.exact}%`],
    ["Completed orders", `${supplier.orders}`],
    ["Risk score", `${supplier.risk}/100`],
  ];

  return (
    <div className="space-y-4">
      <Link href="/suppliers" className="inline-flex items-center gap-2 text-xs font-bold text-[var(--ink-muted)] no-underline hover:text-[var(--ink-primary)]"><ArrowLeft size={14} /> Supplier directory</Link>
      <section className="luma-hero-card p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0"><div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.13em] text-[var(--olive-text)]"><ShieldCheck size={14} /> Supplier profile</div><h1 className="m-0 text-2xl font-extrabold tracking-[-.04em] md:text-[30px]">{supplier.name}</h1><p className="mb-0 mt-2 text-sm text-[var(--ink-muted)]">{supplier.area} <span className="mx-1">·</span> {supplier.terms}</p></div>
          <span className={`badge ${supplier.risk >= 46 ? "badge-danger" : "badge-safe"}`}>{supplier.status} <span className="mono">· {supplier.risk}/100</span></span>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2 md:grid-cols-4">
          {reliability.map(([label, value]) => <div key={label} className="rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3"><div className="text-[11px] text-[var(--ink-muted)]">{label}</div><div className="mono mt-1 text-xl font-extrabold">{value}</div></div>)}
        </div>
      </section>

      {success && <div role="status" className="rounded-[12px] border border-[var(--safe-border)] bg-[var(--safe-bg)] p-3 text-sm font-semibold text-[var(--safe-ink)]">{success}<Link href="/watchlist" className="ml-2 underline">Open watchlist</Link></div>}

      <div className="grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
        <section className="luma-panel p-4 md:p-5">
          <div className="flex items-start justify-between gap-3"><div><h2 className="m-0 text-base font-bold">Delivery consistency</h2><p className="mb-0 mt-1 text-xs text-[var(--ink-muted)]">Recent delivery score snapshots</p></div><span className="badge badge-agent">7 recent orders</span></div>
          <div className="mt-5 flex h-40 items-end gap-2 rounded-[12px] bg-[var(--bg-subtle)] px-4 pb-3 pt-5 sm:gap-4">
            {[96, 94, 99, 97, 98, supplier.exact, 99].map((value, index) => <div key={`${index}-${value}`} title={`Delivery ${index + 1}: ${value}%`} className="relative flex-1 rounded-t-[5px] bg-[var(--olive)]" style={{ height: `${Math.max(12, value)}%`, opacity: index === 5 && supplier.risk >= 46 ? 0.6 : 0.85 }} />)}
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-[var(--ink-muted)]"><span>7 orders ago</span><span>Latest delivery</span></div>
          <div className="mt-5 rounded-[12px] border border-[var(--border-hairline)] p-3"><div className="text-xs font-bold">Terms & service area</div><div className="mt-1 text-sm">{supplier.terms} <span className="mx-1 text-[var(--ink-muted)]">·</span>{supplier.area}</div></div>
        </section>
        <section className="luma-panel p-4 md:p-5">
          <h2 className="m-0 text-base font-bold">Identity checks</h2>
          <p className="mb-0 mt-1 text-xs text-[var(--ink-muted)]">Signals available in the local demo</p>
          <div className="mt-4 grid gap-2">
            {["Store identity", "Bank holder", "Phone account", "Photo hash"].map((label, index) => {
              const conflict = supplier.risk >= 46 && index === 3;
              return <div key={label} className="flex items-center justify-between gap-2 rounded-[10px] border border-[var(--border-hairline)] px-3 py-2.5 text-xs"><span>{label}</span><span className={`badge ${conflict ? "badge-danger" : "badge-safe"}`}>{conflict ? "CONFLICT" : "MATCH"}</span></div>;
            })}
          </div>
          {supplier.risk >= 46 && <div className="mt-4 flex gap-2 rounded-[11px] border border-[var(--amber-border)] bg-[var(--amber-bg)] p-3 text-xs text-[var(--amber-ink)]"><TriangleAlert size={15} className="shrink-0" /><span>Elevated risk. Verify payment details and avoid advance payment until the profile is cleared.</span></div>}
          <button type="button" onClick={() => { setReportOpen(true); setError(""); }} className="btn btn-danger mt-4 w-full"><TriangleAlert size={14} /> Report fraud or issue</button>
        </section>
      </div>

      {reportOpen && <div className="fixed inset-0 z-[100] grid place-items-center bg-black/35 p-3" onMouseDown={(event) => { if (event.target === event.currentTarget) setReportOpen(false); }}>
        <form onSubmit={submitReport} className="luma-hero-card w-full max-w-lg p-5 md:p-6">
          <h2 className="m-0 text-lg font-extrabold">Report a supplier issue</h2>
          <p className="mb-0 mt-1 text-xs text-[var(--ink-muted)]">A report is quarantined locally first and can be reviewed by a moderator.</p>
          <label htmlFor="supplier-evidence" className="mt-4 block text-xs font-semibold">Evidence summary
            <textarea id="supplier-evidence" rows={4} value={evidence} onChange={(event) => { setEvidence(event.target.value); setError(""); }} placeholder="Describe what happened and any evidence you have…" className="mt-1.5 w-full resize-y rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3 text-sm outline-none focus:border-[var(--olive)]" />
          </label>
          {error && <p role="alert" className="mb-0 mt-2 text-xs text-[var(--danger-ink)]">{error}</p>}
          <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end"><button type="button" className="btn" onClick={() => setReportOpen(false)}>Cancel</button><button type="submit" className="btn btn-primary">Submit local report</button></div>
        </form>
      </div>}
    </div>
  );
}
