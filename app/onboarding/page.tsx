"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, MapPin, ShieldCheck, Store } from "lucide-react";
import { useAppState } from "@/src/lib/store";
import { useToast } from "@/src/components/ui/Toast";

const riskModes = [
  { name: "100% COD", description: "Tanpa uang muka", icon: "AMAN" },
  { name: "Balanced", description: "Aman dan hemat", icon: "PILIHAN" },
  { name: "Lowest Cost Safe", description: "Utamakan harga aman", icon: "HEMAT" },
] as const;
const buffers = [2, 3, 5] as const;
const districts = ["Purwokerto Timur", "Purwokerto Barat", "Purwokerto Utara", "Purwokerto Selatan", "Sokaraja"];

export default function OnboardingPage() {
  const router = useRouter();
  const { state, dispatch } = useAppState();
  const showToast = useToast();
  const [name, setName] = useState(state.storeName);
  const [kecamatan, setKecamatan] = useState(state.kecamatan);
  const [riskMode, setRiskMode] = useState(state.riskMode);
  const [alertBuffer, setAlertBuffer] = useState<number>(state.alertBuffer);
  const [nameError, setNameError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = name.trim();
    if (cleanName.length < 2) {
      setNameError("Nama warung minimal 2 karakter.");
      return;
    }
    setNameError("");
    dispatch({ type: "UPDATE_STORE", name: cleanName, kecamatan, riskMode, alertBuffer });
    showToast("Pengaturan warung berhasil disimpan.");
    router.push("/overview");
  };

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] px-4 py-8 text-[var(--ink-primary)] sm:px-6 sm:py-12">
      <div className="mx-auto grid w-full max-w-[1040px] gap-6 lg:grid-cols-[.72fr_1.28fr] lg:items-stretch">
        <aside className="luma-hero-card pantry-grid flex flex-col justify-between gap-8 p-6 sm:p-8">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-[14px] bg-[var(--ink-primary)] text-[var(--bg-canvas)]"><ShieldCheck size={20} /></span>
              <strong className="text-[19px] tracking-[-.04em]">Kemas</strong>
            </div>
            <div className="mt-10 inline-flex items-center gap-2 rounded-full border border-[var(--olive-border)] bg-[var(--olive-soft)] px-3 py-1.5 text-[10px] font-bold text-[var(--olive-text)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--olive)]" /> LANGKAH TERAKHIR
            </div>
            <h1 className="mb-3 mt-4 max-w-[400px] text-[30px] leading-[1.12] tracking-[-.045em] sm:text-[38px]">Siapkan ruang belanja warungmu.</h1>
            <p className="m-0 max-w-[380px] text-[13px] leading-6 text-[var(--ink-secondary)]">Atur lokasi, preferensi belanja aman, dan batas pengingat stok. Semua pengaturan bisa diubah kapan saja.</p>
          </div>
          <div className="luma-panel flex items-center gap-3 p-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-[var(--amber-soft)] text-[var(--amber-text)]"><MapPin size={18} /></span>
            <div><div className="text-[11px] font-bold">Area demo Banyumas</div><div className="mt-1 text-[10px] text-[var(--ink-muted)]">Lokasi digunakan untuk ongkir pemasok.</div></div>
          </div>
        </aside>

        <form onSubmit={handleSubmit} noValidate className="luma-panel p-5 sm:p-7 lg:p-8">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-5">
            <div>
              <div className="mono text-[10px] font-bold tracking-[.12em] text-[var(--ink-muted)]">SETUP WARUNG · 1/1</div>
              <h2 className="mb-0 mt-2 text-[23px] tracking-[-.04em] sm:text-[27px]">Profil usaha</h2>
            </div>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-[var(--olive-soft)] text-[var(--olive-text)]"><Store size={20} /></span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="store-name" className="block text-[12px] font-bold">Nama warung</label>
              <input
                id="store-name"
                value={name}
                onChange={(event) => { setName(event.target.value); setNameError(""); }}
                aria-invalid={Boolean(nameError)}
                aria-describedby={nameError ? "store-name-error" : undefined}
                className="form-control"
                autoComplete="organization"
              />
              {nameError && <p id="store-name-error" className="form-error mb-0 mt-1.5">{nameError}</p>}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="store-district" className="block text-[12px] font-bold">Kecamatan</label>
              <select id="store-district" value={kecamatan} onChange={(event) => setKecamatan(event.target.value)} className="form-control">
                {districts.map((district) => <option key={district}>{district}</option>)}
              </select>
              <p className="mb-0 mt-1.5 text-[10px] text-[var(--ink-muted)]">Dipakai untuk memperkirakan pemasok dan biaya pengiriman lokal.</p>
            </div>
          </div>

          <fieldset className="mt-6 border-0 p-0">
            <legend className="text-[12px] font-bold">Preferensi risiko</legend>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
              {riskModes.map((mode) => {
                const selected = riskMode === mode.name;
                return (
                  <button
                    key={mode.name}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setRiskMode(mode.name)}
                    className={`relative min-h-[112px] rounded-[14px] border p-3 text-left transition ${
                      selected ? "border-[var(--olive)] bg-[var(--olive-soft)] shadow-[0_0_0_1px_var(--olive)]" : "border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    {selected && <span className="absolute right-2.5 top-2.5 grid h-5 w-5 place-items-center rounded-full bg-[var(--olive-text)] text-white"><Check size={12} /></span>}
                    <span className="mono text-[9px] font-bold tracking-[.1em] text-[var(--ink-muted)]">{mode.icon}</span>
                    <strong className="mt-2 block pr-5 text-[11px] leading-4">{mode.name}</strong>
                    <span className="mt-1 block text-[10px] text-[var(--ink-muted)]">{mode.description}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="mt-6 border-0 p-0">
            <legend className="text-[12px] font-bold">Ingatkan saat stok cukup untuk</legend>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {buffers.map((days) => {
                const selected = alertBuffer === days;
                return (
                  <button key={days} type="button" aria-pressed={selected} onClick={() => setAlertBuffer(days)} className={`flex min-h-[50px] items-center justify-center gap-2 rounded-[12px] border px-2 text-[12px] font-bold transition ${selected ? "border-[var(--amber)] bg-[var(--amber-soft)] text-[var(--amber-text)]" : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]"}`}>
                    {selected && <Check size={14} />}{days} hari
                  </button>
                );
              })}
            </div>
            <p className="mb-0 mt-2 text-[10px] text-[var(--ink-muted)]">Peringatan stok rendah akan muncul saat persediaan tersisa sekitar {alertBuffer} hari.</p>
          </fieldset>

          <button type="submit" className="btn btn-primary mt-7 h-12 w-full justify-between rounded-[12px] px-4">
            <span className="inline-flex items-center gap-2"><ShieldCheck size={16} /> Simpan & buka workspace</span><ArrowRight size={16} />
          </button>
          <p className="mb-0 mt-3 text-center text-[10px] text-[var(--ink-muted)]">Pengaturan demo tersimpan secara lokal di perangkat ini.</p>
        </form>
      </div>
    </main>
  );
}
