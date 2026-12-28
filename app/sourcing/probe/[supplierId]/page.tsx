"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CircleHelp,
  Clock3,
  MessageSquareText,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Store,
} from "lucide-react";
import { useAppState } from "@/src/lib/store";

const turns = [
  {
    title: "01 · Verify today's stock",
    prompt: "Ask for the sealed stock beside a one-time phrase and today's date.",
    reply: "“Foto yang itu saja ya, stoknya cepat habis. Kalau mau, transfer sekarang biar saya tahan.”",
    flag: "NONCE REFUSED",
    points: "+18",
    detail: "No live stock proof · redirects to prepayment",
  },
  {
    title: "02 · Ask for COD pickup",
    prompt: "Offer a quick warehouse pickup and payment after counting the goods.",
    reply: "“Gudang sedang tutup untuk pembeli. DP 100% dulu, nanti kurir saya antar.”",
    flag: "COD DODGE",
    points: "+15",
    detail: "Pickup declined · full deposit repeated",
  },
  {
    title: "03 · Confirm account name",
    prompt: "Ask the seller to confirm the nota total and bank account holder.",
    reply: "“Transfer ke BCA atas nama Budi Santoso. Nominalnya sesuai nota.”",
    flag: "NAME MISMATCH",
    points: "+15",
    detail: "Bank holder does not match the business name",
  },
] as const;

const scoreSteps = [46, 64, 79, 94];

export default function ProbePage() {
  const { supplierId } = useParams<{ supplierId: string }>();
  const { state } = useAppState();
  const supplier = state.suppliers.find((item) => item.id === supplierId)
    ?? state.suppliers.find((item) => item.id === "sup-berkahjaya");
  const [completedTurns, setCompletedTurns] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [quarantined, setQuarantined] = useState(false);
  const score = scoreSteps[Math.min(completedTurns, scoreSteps.length - 1)];
  const scoreLabel = score >= 90 ? "Critical" : score >= 60 ? "Elevated" : "Watch";

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setTimeout(() => {
      const next = Math.min(completedTurns + 1, turns.length);
      setCompletedTurns(next);
      if (next === turns.length) setIsRunning(false);
    }, 900);
    return () => window.clearTimeout(timer);
  }, [completedTurns, isRunning]);

  const runProbe = () => {
    setCompletedTurns(0);
    setIsRunning(true);
  };

  return (
    <main className="space-y-4">
      <Link href="/sourcing" className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--ink-muted)] no-underline hover:text-[var(--ink-primary)]">
        <ArrowLeft size={13} /> Back to sourcing
      </Link>

      <section className="luma-hero-card p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--amber-bg)] text-[var(--amber-ink)]">
              <ShieldAlert size={19} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--amber-ink)]">Isolated supplier sandbox</span>
                <span className="badge badge-safe"><ShieldCheck size={12} /> No external messages</span>
              </div>
              <h1 className="mb-0 mt-1 text-[22px] font-bold tracking-[-0.04em]">{supplier?.name ?? "Local supplier"}</h1>
              <p className="mb-0 mt-1 text-[11px] text-[var(--ink-muted)]">
                {supplier?.area ?? "Banyumas"} · supplier ID <span className="mono">{supplier?.id ?? supplierId}</span> · synthetic replies
              </p>
            </div>
          </div>
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-[var(--ink-muted)]"><Store size={12} /> Current offer</div>
            <div className="mt-1 text-[12px] font-bold">Minyakita · <span className="mono">Rp 12.800/L</span></div>
            <div className="mt-0.5 text-[10px] text-[var(--ink-muted)]">Account age · 11 days · 100% DP</div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl bg-[var(--amber-bg)] px-3 py-2.5 text-[10px] leading-4 text-[var(--amber-ink)]">
          <CircleHelp size={14} className="shrink-0" />
          <span><b>Simulation only.</b> These turns are sample prompts and replies; they do not contact the supplier or change a backend record.</span>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn btn-primary" onClick={runProbe} disabled={isRunning}>
            <Play size={14} /> {isRunning ? "Probe in progress…" : completedTurns === turns.length ? "Replay 3-turn probe" : "Authorize 3-turn probe"}
          </button>
          {(completedTurns > 0 || quarantined) && (
            <button
              type="button"
              className="btn"
              onClick={() => {
                setCompletedTurns(0);
                setIsRunning(false);
                setQuarantined(false);
              }}
            >
              <RotateCcw size={14} /> Reset demo
            </button>
          )}
        </div>
        <button
          type="button"
          className={quarantined ? "btn btn-danger" : "btn"}
          onClick={() => setQuarantined((value) => !value)}
          aria-pressed={quarantined}
        >
          <AlertTriangle size={14} /> {quarantined ? "Marked unsafe locally" : "Skip · mark unsafe"}
        </button>
      </div>

      <div className="grid items-start gap-3 xl:grid-cols-[minmax(0,1fr)_300px]">
        <section className="luma-panel overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] px-4 py-3">
            <div>
              <h2 className="m-0 text-[14px] font-bold">Verification turns</h2>
              <p className="mb-0 mt-0.5 text-[10px] text-[var(--ink-muted)]">Progression is staged so each mock reply can be reviewed.</p>
            </div>
            <span className="badge badge-agent"><MessageSquareText size={12} /> {completedTurns}/{turns.length} reviewed</span>
          </div>
          <div className="grid gap-2 p-3 md:grid-cols-3">
            {turns.map((turn, index) => {
              const done = index < completedTurns;
              const current = isRunning && index === completedTurns;
              return (
                <article key={turn.title} className={`flex min-h-[245px] flex-col rounded-xl border p-3 transition ${
                  current ? "border-[var(--amber-border)] bg-[var(--amber-bg)]" : "border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
                }`}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-[12px] font-bold">{turn.title}</div>
                    <span className={`badge ${done ? "badge-danger" : current ? "badge-amber" : "badge-agent"}`}>
                      {done ? <Check size={11} /> : current ? <Clock3 size={11} /> : <CircleHelp size={11} />}
                      {done ? "Reviewed" : current ? "Checking" : "Ready"}
                    </span>
                  </div>
                  <div className="mt-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
                    <div className="text-[9px] font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">Buyer asks</div>
                    <div className="mt-1 text-[10px] leading-4 text-[var(--ink-secondary)]">{turn.prompt}</div>
                  </div>
                  <div className="mt-2 rounded-lg bg-[var(--bg-surface)] p-2.5">
                    <div className="text-[9px] font-bold uppercase tracking-[0.1em] text-[var(--ink-muted)]">Simulated seller reply</div>
                    <blockquote className="mb-0 mt-1 text-[11px] leading-5 text-[var(--ink-primary)]">{turn.reply}</blockquote>
                  </div>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
                    <span className="badge badge-danger mono">{turn.flag}</span>
                    <span className="mono text-[11px] font-bold text-[var(--danger-ink)]">{turn.points}</span>
                  </div>
                  <div className="mt-1 text-[9px] leading-4 text-[var(--ink-muted)]">{turn.detail}</div>
                </article>
              );
            })}
          </div>
        </section>

        <aside className="luma-panel p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] font-bold">Contradiction meter</div>
              <div className="mt-0.5 text-[10px] text-[var(--ink-muted)]">Local signal score · out of 100</div>
            </div>
            <div
              className="grid h-[74px] w-[74px] place-items-center rounded-full"
              style={{ background: `conic-gradient(var(--danger-dot) ${score * 3.6}deg, var(--bg-subtle) 0deg)` }}
              aria-label={`Risk score ${score} out of 100`}
            >
              <div className="grid h-[58px] w-[58px] place-items-center rounded-full bg-[var(--bg-surface)]">
                <div className="text-center">
                  <div className="mono text-[20px] font-extrabold leading-5">{score}</div>
                  <div className="text-[8px] text-[var(--ink-muted)]">/100</div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className={`badge ${score >= 90 ? "badge-danger" : "badge-amber"}`}>{scoreLabel}</span>
            <span className="text-[10px] text-[var(--ink-muted)]">Starting score · 46</span>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-1.5" aria-label="Probe score milestones">
            {scoreSteps.map((step, index) => (
              <div key={step} className="text-center">
                <div className={`h-1.5 rounded-full ${index <= completedTurns ? "bg-[var(--danger-dot)]" : "bg-[var(--bg-subtle)]"}`} />
                <div className={`mono mt-1 text-[9px] ${index <= completedTurns ? "font-bold text-[var(--danger-ink)]" : "text-[var(--ink-muted)]"}`}>{step}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2">
            {["Stock nonce refused", "COD pickup declined", "Account name differs"].map((reason, index) => (
              <div key={reason} className="flex items-center gap-2 border-t border-[var(--border-hairline)] pt-2 text-[10px]">
                <span className={`grid h-5 w-5 place-items-center rounded-full ${index < completedTurns ? "bg-[var(--danger-bg)] text-[var(--danger-ink)]" : "bg-[var(--bg-subtle)] text-[var(--ink-muted)]"}`}>
                  {index < completedTurns ? <Check size={11} /> : index + 1}
                </span>
                {reason}
              </div>
            ))}
          </div>
          {score >= 90 && (
            <div className="mt-4 rounded-xl bg-[var(--danger-bg)] p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[var(--danger-ink)]"><ShieldAlert size={14} /> Probe failed · quarantine advised</div>
              <p className="mb-0 mt-1 text-[10px] leading-4 text-[var(--danger-ink)]">Do not transfer a deposit. Continue with verified basket options instead.</p>
              <Link href="/recommendations" className="btn btn-primary mt-3 w-full">See safe baskets <ArrowRight size={13} /></Link>
            </div>
          )}
          {quarantined && <div className="mt-3 rounded-lg border border-[var(--danger-border)] p-2 text-[10px] text-[var(--danger-ink)]">This supplier is marked unsafe in this demo session.</div>}
        </aside>
      </div>
    </main>
  );
}
