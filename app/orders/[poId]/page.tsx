"use client";

import Link from "next/link";
import { useState } from "react";
import { useParams } from "next/navigation";
import { ArrowLeft, Check, CircleAlert, PackageCheck, Scale, Truck } from "lucide-react";
import { useAppState } from "@/src/lib/store";
import { formatIDR } from "@/src/lib/format";

const orderedQuantity = 50;

export default function OrderDetailPage() {
  const { poId } = useParams<{ poId: string }>();
  const { state, dispatch } = useAppState();
  const order = state.orders.find((candidate) => candidate.id === poId);
  const [actualInput, setActualInput] = useState(poId === "PO-KM-2026-0084" ? "47.5" : "50");
  const [feedback, setFeedback] = useState("");
  const actual = Number(actualInput);
  const validQuantity = actualInput.trim() !== "" && Number.isFinite(actual) && actual >= 0 && actual <= orderedQuantity;
  const shortage = validQuantity ? Math.max(0, orderedQuantity - actual) : 0;
  const discrepancy = shortage * 12400;

  if (!order) {
    return (
      <div className="mx-auto max-w-xl py-12">
        <section className="luma-hero-card p-6 text-center md:p-9">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[var(--amber-bg)] text-[var(--amber-ink)]"><CircleAlert size={22} /></div>
          <h1 className="mb-2 mt-4 text-xl font-extrabold">We couldn’t find that order</h1>
          <p className="mt-0 text-sm text-[var(--ink-muted)]">This purchase order may have been removed or the link may be out of date.</p>
          <Link href="/orders" className="btn btn-primary mt-2"><ArrowLeft size={15} /> Back to orders</Link>
        </section>
      </div>
    );
  }

  const isUnavailable = order.status === "Completed" || order.status === "Disputed";
  const showWeightCheck = order.status === "Pending Weigh-In";

  function submitReceipt() {
    if (!order) return;
    setFeedback("");
    if (!validQuantity) return;
    if (actual < orderedQuantity) {
      dispatch({ type: "WEIGH_IN", poId: order.id, actual });
      setFeedback("Short delivery recorded. A claim was logged and received stock was updated.");
    } else {
      dispatch({ type: "RECEIVE_ORDER", poId: order.id, actual });
      setFeedback("Receipt confirmed and inventory updated.");
    }
  }

  return (
    <div className="space-y-4">
      <Link href="/orders" className="inline-flex items-center gap-2 text-xs font-bold text-[var(--ink-muted)] no-underline hover:text-[var(--ink-primary)]"><ArrowLeft size={14} /> All orders</Link>
      <section className="luma-hero-card p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.12em] text-[var(--olive-text)]"><PackageCheck size={14} /> Purchase order</div>
            <h1 className="mono m-0 text-xl font-extrabold tracking-[-.03em] md:text-2xl">{order.id}</h1>
            <p className="mb-0 mt-2 text-sm text-[var(--ink-muted)]">{order.supplier} <span className="mx-1">·</span> {order.date}</p>
          </div>
          <span className={`badge ${order.status === "Completed" ? "badge-safe" : order.status === "Disputed" || order.logistic === "RESI ANOMALY" ? "badge-danger" : "badge-amber"}`}>{order.status}</span>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2 md:grid-cols-4">
          {[
            ["Landed total", formatIDR(order.total)],
            ["Courier reference", order.resi],
            ["Logistics", order.logistic],
            ["Integrity nonce", "KM-749"],
          ].map(([label, value]) => <div key={label} className="min-w-0 rounded-[13px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3"><div className="text-[10px] text-[var(--ink-muted)]">{label}</div><div className="mono mt-1 truncate text-xs font-bold">{value}</div></div>)}
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-[1.15fr_.85fr]">
        <section className="luma-panel p-4 md:p-5">
          <div className="flex items-center gap-2"><Truck size={17} className="text-[var(--olive-text)]" /><h2 className="m-0 text-base font-bold">Logistics trail</h2></div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {["PO locked", "Dispatched", "Hub scan", "Delivered"].map((step, index) => {
              const completed = order.status === "Completed" || order.status === "Disputed" || (order.status === "Pending Weigh-In" && index < 3) || (order.status === "In Transit" && index < 2);
              return <div key={step} className="flex items-center gap-2 text-xs sm:block sm:text-center">
                <div className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${completed ? "bg-[var(--olive-soft)] text-[var(--olive-text)]" : "bg-[var(--bg-subtle)] text-[var(--ink-muted)]"} sm:mx-auto sm:mb-2`}>{completed ? <Check size={14} /> : <span>{index + 1}</span>}</div>
                <div className={completed ? "font-semibold" : "text-[var(--ink-muted)]"}>{step}</div>
              </div>;
            })}
          </div>
          {order.logistic === "RESI ANOMALY" && <div className="mt-5 rounded-[12px] border border-[var(--danger-border)] bg-[var(--danger-bg)] p-3 text-sm text-[var(--danger-ink)]"><strong>Route needs review</strong><div className="mt-1 text-xs">Unexpected route detected: Surabaya → Semarang → Jakarta.</div></div>}
          {order.logistic === "ONGKIR DISPUTE" && <div className="mt-5 rounded-[12px] border border-[var(--amber-border)] bg-[var(--amber-bg)] p-3 text-sm text-[var(--amber-ink)]"><strong>Shipping charge flagged</strong><div className="mt-1 text-xs">Billed Rp 95.000 against a local benchmark of Rp 20.000.</div></div>}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-4 text-xs">
            <span className="text-[var(--ink-muted)]">Tamper-evident order proof</span><span className="mono rounded-lg bg-[var(--bg-subtle)] px-2 py-1">NONCE KM-749</span>
          </div>
        </section>

        <section className="luma-panel p-4 md:p-5">
          <div className="flex items-center gap-2"><Scale size={17} className="text-[var(--olive-text)]" /><h2 className="m-0 text-base font-bold">Receive & weigh</h2></div>
          <p className="mb-0 mt-2 text-xs text-[var(--ink-muted)]">Expected quantity: <strong className="text-[var(--ink-primary)]">{orderedQuantity} kg</strong></p>
          <label className="mt-4 block text-xs font-semibold" htmlFor="actual-weight">Actual received (kg)
            <input id="actual-weight" type="number" min="0" max={orderedQuantity} step="0.1" value={actualInput} onChange={(event) => { setActualInput(event.target.value); setFeedback(""); }} aria-invalid={!validQuantity} className="mt-1.5 h-11 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--ink-primary)] outline-none focus:border-[var(--olive)]" />
          </label>
          {!validQuantity && <p className="mb-0 mt-1 text-xs text-[var(--danger-ink)]">Enter a quantity from 0 to {orderedQuantity} kg.</p>}
          {validQuantity && shortage > 0 && <div className="mt-3 rounded-[11px] border border-[var(--danger-border)] bg-[var(--danger-bg)] p-3 text-xs text-[var(--danger-ink)]"><strong>{shortage.toFixed(1)} kg short ({(shortage / orderedQuantity * 100).toFixed(1)}%)</strong><div className="mt-1">{formatIDR(discrepancy)} estimated discrepancy</div></div>}
          {feedback && <p role="status" className="mb-0 mt-3 rounded-[10px] bg-[var(--safe-bg)] p-3 text-xs font-semibold text-[var(--safe-ink)]">{feedback}</p>}
          {isUnavailable && <p className="mb-0 mt-3 rounded-[10px] bg-[var(--bg-subtle)] p-3 text-xs text-[var(--ink-muted)]">This order is already {order.status.toLowerCase()} and cannot be received again.</p>}
          <button type="button" onClick={submitReceipt} disabled={!validQuantity || isUnavailable || (!showWeightCheck && order.status !== "In Transit")} className="btn btn-primary mt-4 w-full disabled:cursor-not-allowed disabled:opacity-45">
            {validQuantity && actual < orderedQuantity ? "Accept partial & log claim" : "Confirm full receipt"}
          </button>
          <div className="mt-3 flex items-center justify-between text-[11px] text-[var(--ink-muted)]"><span>Photo proof</span><span className="badge">Attachment mock</span></div>
        </section>
      </div>
    </div>
  );
}
