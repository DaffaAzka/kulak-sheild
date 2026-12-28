"use client";

import { useState, type FormEvent } from "react";
import { Check, RotateCcw, Settings2, Store, SunMoon, TriangleAlert } from "lucide-react";
import { useAppState } from "@/src/lib/store";

const districts = ["Purwokerto Timur", "Purwokerto Utara", "Purwokerto Selatan", "Sokaraja", "Wangon", "Ajibarang"];

export default function SettingsPage() {
  const { state, dispatch } = useAppState();
  const [name, setName] = useState(state.storeName);
  const [kecamatan, setKecamatan] = useState(state.kecamatan);
  const [riskMode, setRiskMode] = useState(state.riskMode);
  const [bufferInput, setBufferInput] = useState(String(state.alertBuffer));
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    const buffer = Number(bufferInput);
    if (trimmedName.length < 2) {
      setError("Store name must contain at least 2 characters.");
      setSaved(false);
      return;
    }
    if (!Number.isInteger(buffer) || buffer < 1 || buffer > 14) {
      setError("Low-stock buffer must be a whole number from 1 to 14 days.");
      setSaved(false);
      return;
    }
    dispatch({ type: "UPDATE_STORE", name: trimmedName, kecamatan, riskMode, alertBuffer: buffer });
    setName(trimmedName);
    setError("");
    setSaved(true);
  }

  function resetDemo() {
    localStorage.removeItem("kemas_state");
    dispatch({ type: "RESET" });
    setResetOpen(false);
    setSaved(false);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <section className="luma-hero-card p-5 md:p-6">
        <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.14em] text-[var(--olive-text)]"><Settings2 size={14} /> Workspace preferences</div>
        <h1 className="m-0 text-2xl font-extrabold tracking-[-.04em] md:text-[30px]">Settings</h1>
        <p className="mb-0 mt-2 text-sm text-[var(--ink-muted)]">Tune your store profile, alerts, and local demo experience. Changes are saved on this device.</p>
      </section>

      <form onSubmit={saveProfile} className="space-y-4">
        <section className="luma-panel p-4 md:p-5">
          <div className="flex items-center gap-2"><Store size={16} className="text-[var(--olive-text)]" /><h2 className="m-0 text-base font-bold">Store profile</h2></div>
          <p className="mb-0 mt-1 text-xs text-[var(--ink-muted)]">Used on purchase reports and local watchlist submissions.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label htmlFor="store-name" className="block text-xs font-semibold">Store name
              <input id="store-name" value={name} onChange={(event) => { setName(event.target.value); setSaved(false); setError(""); }} maxLength={80} aria-invalid={Boolean(error && name.trim().length < 2)} className="mt-1.5 h-11 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-sm outline-none focus:border-[var(--olive)]" />
            </label>
            <label htmlFor="store-district" className="block text-xs font-semibold">Kecamatan
              <select id="store-district" value={kecamatan} onChange={(event) => { setKecamatan(event.target.value); setSaved(false); }} className="mt-1.5 h-11 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-sm outline-none focus:border-[var(--olive)]">
                {!districts.includes(kecamatan) && <option>{kecamatan}</option>}
                {districts.map((district) => <option key={district}>{district}</option>)}
              </select>
            </label>
          </div>
        </section>

        <section className="luma-panel p-4 md:p-5">
          <h2 className="m-0 text-base font-bold">Inventory alerts</h2>
          <p className="mb-0 mt-1 text-xs text-[var(--ink-muted)]">Set the lead time for a low-stock warning before replenishment is needed.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label htmlFor="alert-buffer" className="block text-xs font-semibold">Low-stock buffer (days)
              <input id="alert-buffer" type="number" min="1" max="14" step="1" value={bufferInput} onChange={(event) => { setBufferInput(event.target.value); setSaved(false); setError(""); }} aria-invalid={Boolean(error && (!Number.isInteger(Number(bufferInput)) || Number(bufferInput) < 1 || Number(bufferInput) > 14))} className="mt-1.5 h-11 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-sm outline-none focus:border-[var(--olive)]" />
            </label>
            <label htmlFor="risk-mode" className="block text-xs font-semibold">Sourcing risk sensitivity
              <select id="risk-mode" value={riskMode} onChange={(event) => { setRiskMode(event.target.value); setSaved(false); }} className="mt-1.5 h-11 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-sm outline-none focus:border-[var(--olive)]"><option>Balanced</option><option>Conservative</option><option>Flexible</option></select>
            </label>
          </div>
        </section>

        <section className="luma-panel p-4 md:p-5">
          <div className="flex items-center gap-2"><SunMoon size={16} className="text-[var(--olive-text)]" /><h2 className="m-0 text-base font-bold">Appearance & role preview</h2></div>
          <p className="mb-0 mt-1 text-xs text-[var(--ink-muted)]">Preview how the workspace looks in light and dark modes, or switch demo roles.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => dispatch({ type: "SET_THEME", theme: "light" })} aria-pressed={state.theme === "light"} className={`btn ${state.theme === "light" ? "btn-primary" : ""}`}>Warm light</button>
            <button type="button" onClick={() => dispatch({ type: "SET_THEME", theme: "dark" })} aria-pressed={state.theme === "dark"} className={`btn ${state.theme === "dark" ? "btn-primary" : ""}`}>Dark</button>
            <button type="button" onClick={() => dispatch({ type: "SET_ROLE", role: state.role === "Buyer" ? "Moderator" : "Buyer" })} className="btn">{state.role === "Buyer" ? "Preview moderator" : "Preview buyer"}</button>
            <span className="ml-auto self-center text-xs text-[var(--ink-muted)]">Current role: <strong className="text-[var(--ink-primary)]">{state.role}</strong></span>
          </div>
        </section>

        {error && <p role="alert" className="m-0 rounded-[10px] border border-[var(--danger-border)] bg-[var(--danger-bg)] p-3 text-xs text-[var(--danger-ink)]">{error}</p>}
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="btn btn-primary">Save preferences</button>
          {saved && <span role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--safe-ink)]"><Check size={14} /> Saved to this device</span>}
        </div>
      </form>

      <section className="rounded-[16px] border border-[var(--danger-border)] bg-[var(--bg-surface)] p-4 md:p-5">
        <div className="flex items-start gap-3"><div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--danger-bg)] text-[var(--danger-ink)]"><TriangleAlert size={17} /></div><div className="min-w-0 flex-1"><h2 className="m-0 text-base font-bold text-[var(--danger-ink)]">Danger zone</h2><p className="mb-3 mt-1 text-xs text-[var(--ink-muted)]">Restore orders, inventory, reports, profile, and preferences to the original demo data.</p><button type="button" className="btn btn-danger" onClick={() => setResetOpen(true)}><RotateCcw size={14} /> Reset demo data</button></div></div>
      </section>

      {resetOpen && <div className="fixed inset-0 z-[100] grid place-items-center bg-black/35 p-3" onMouseDown={(event) => { if (event.target === event.currentTarget) setResetOpen(false); }}>
        <section role="dialog" aria-modal="true" aria-labelledby="reset-title" className="luma-hero-card w-full max-w-md p-5 md:p-6">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--danger-bg)] text-[var(--danger-ink)]"><TriangleAlert size={19} /></div>
          <h2 id="reset-title" className="mb-0 mt-3 text-lg font-extrabold">Reset all demo data?</h2>
          <p className="mb-0 mt-2 text-sm text-[var(--ink-muted)]">This permanently clears your locally saved changes and restores the original example workspace.</p>
          <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end"><button type="button" className="btn" onClick={() => setResetOpen(false)}>Keep my data</button><button type="button" className="btn btn-danger" onClick={resetDemo}><RotateCcw size={14} /> Reset demo</button></div>
        </section>
      </div>}
    </div>
  );
}
