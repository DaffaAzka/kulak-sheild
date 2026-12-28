"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowDownRight, ArrowRight, Boxes, PackageCheck, ShieldAlert, Truck, X } from "lucide-react";
import { useAppState } from "@/src/lib/store";
import { daysLeft, formatIDR, formatQty } from "@/src/lib/format";
import { useToast } from "@/src/components/ui/Toast";

export default function OverviewPage() {
  const { state, dispatch } = useAppState();
  const showToast = useToast();
  const lowStock = state.inventory.filter((item) => daysLeft(item.stock, item.burn) < state.alertBuffer);
  const restockQueue = [...state.inventory].sort((a, b) => daysLeft(a.stock, a.burn) - daysLeft(b.stock, b.burn)).slice(0, 4);
  const priceSpikes = state.inventory.filter((item) => item.lastPaid > item.ceiling);
  const [logOpen, setLogOpen] = useState(false);
  const [selectedCode, setSelectedCode] = useState(lowStock[0]?.code ?? state.inventory[0]?.code ?? "");
  const [quantity, setQuantity] = useState("");
  const [quantityError, setQuantityError] = useState("");

  const selectedItem = state.inventory.find((item) => item.code === selectedCode);

  const logUsage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const qty = Number(quantity);
    if (!Number.isFinite(qty) || qty <= 0) {
      setQuantityError("Masukkan jumlah pemakaian lebih dari 0.");
      return;
    }
    if (!selectedItem || qty > selectedItem.stock) {
      setQuantityError(`Jumlah melebihi stok tersedia${selectedItem ? ` (${formatQty(selectedItem.stock)} ${selectedItem.unit})` : ""}.`);
      return;
    }
    dispatch({ type: "USE_STOCK", code: selectedItem.code, qty });
    showToast(`${formatQty(qty)} ${selectedItem.unit} ${selectedItem.name} dicatat sebagai pemakaian.`);
    setLogOpen(false);
    setQuantity("");
    setQuantityError("");
  };

  return (
    <main className="space-y-5">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--olive-border)] bg-[var(--olive-soft)] px-3 py-1 text-[10px] font-bold text-[var(--olive-text)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--olive)]" /> WORKSPACE WARUNG
          </div>
          <h1 className="mb-0 mt-3 text-[24px] tracking-[-.045em] sm:text-[30px]">{state.storeName}</h1>
          <p className="mb-0 mt-1 flex items-center gap-1.5 text-[12px] text-[var(--ink-muted)]">{state.kecamatan} <span>·</span> Ringkasan stok dan belanja aman</p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <button type="button" className="btn justify-center" onClick={() => { setSelectedCode(lowStock[0]?.code ?? state.inventory[0]?.code ?? ""); setLogOpen(true); }}>
            <Boxes size={15} /> Catat stok terpakai
          </button>
          <Link href="/sourcing" className="btn btn-primary justify-center">
            <ShieldAlert size={15} /> Cari pemasok aman <ArrowRight size={14} />
          </Link>
        </div>
      </header>

      <section aria-label="Ringkasan warung" className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {[
          { label: "Perlu restock", value: `${lowStock.length} bahan`, sub: `Pengingat di bawah ${state.alertBuffer} hari`, icon: AlertTriangle, tone: "amber" },
          { label: "Estimasi belanja aman", value: "Rp 1.185.600", sub: "Rp 34.150 di bawah rata-rata", icon: PackageCheck, tone: "olive" },
          { label: "Risiko yang dicekal", value: "Rp 292.800", sub: "2 penawaran dikarantina", icon: ShieldAlert, tone: "berry" },
          { label: "Pengiriman aktif", value: "2 pesanan", sub: "1 timbang · 1 resi perlu cek", icon: Truck, tone: "indigo" },
        ].map(({ label, value, sub, icon: Icon, tone }) => (
          <article key={label} className="luma-panel min-w-0 p-3.5 sm:p-4">
            <div className="flex items-start justify-between gap-2">
              <span className="text-[10px] font-semibold leading-4 text-[var(--ink-muted)] sm:text-[11px]">{label}</span>
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-[10px] ${tone === "amber" ? "bg-[var(--amber-soft)] text-[var(--amber-text)]" : tone === "olive" ? "bg-[var(--olive-soft)] text-[var(--olive-text)]" : tone === "berry" ? "bg-[var(--berry-soft)] text-[var(--berry)]" : "bg-[var(--indigo-soft)] text-[var(--indigo)]"}`}><Icon size={15} /></span>
            </div>
            <div className="mono mt-3 truncate text-[17px] font-bold tracking-[-.04em] sm:text-[20px]">{value}</div>
            <div className="mt-1 text-[10px] leading-4 text-[var(--ink-muted)]">{sub}</div>
          </article>
        ))}
      </section>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(260px,.8fr)]">
        <section className="luma-panel overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-4 py-4 sm:px-5">
            <div>
              <h2 className="m-0 text-[15px] tracking-[-.025em]">Prioritas restock</h2>
              <p className="mb-0 mt-1 text-[10px] text-[var(--ink-muted)]">Stok paling cepat habis berdasarkan pemakaian harian</p>
            </div>
            <Link href="/inventory" className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold text-[var(--amber-text)] no-underline">Semua stok <ArrowRight size={13} /></Link>
          </div>

          <div className="hidden md:block">
            <div className="table-wrap">
              <table className="data-table">
                <thead><tr><th>Bahan baku</th><th>Stok</th><th>Sisa hari</th><th>Harga terakhir / HET-HAP</th><th></th></tr></thead>
                <tbody>
                  {restockQueue.map((item) => {
                    const days = daysLeft(item.stock, item.burn);
                    return (
                      <tr key={item.code}>
                        <td><strong>{item.name}</strong><div className="mono text-[9px] text-[var(--ink-muted)]">{item.code}</div></td>
                        <td className="mono">{formatQty(item.stock)} / {formatQty(item.par)} {item.unit}</td>
                        <td><span className={`badge mono ${days < 2 ? "badge-danger" : days < state.alertBuffer ? "badge-amber" : "badge-safe"}`}>{days.toFixed(1)} hari</span></td>
                        <td className="mono text-[11px]">{formatIDR(item.lastPaid)} <span className="text-[var(--ink-muted)]">/ {formatIDR(item.ceiling)}</span></td>
                        <td><Link className="btn min-h-[30px] px-2.5 text-[11px]" href={`/inventory/${item.code}`}>Lihat</Link></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <div className="grid gap-2 p-3 md:hidden">
            {restockQueue.map((item) => {
              const days = daysLeft(item.stock, item.burn);
              return (
                <Link key={item.code} href={`/inventory/${item.code}`} className="rounded-[13px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-[var(--ink-primary)] no-underline">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0"><strong className="block truncate text-[12px]">{item.name}</strong><span className="mono text-[9px] text-[var(--ink-muted)]">{item.code}</span></div>
                    <span className={`badge mono ${days < 2 ? "badge-danger" : days < state.alertBuffer ? "badge-amber" : "badge-safe"}`}>{days.toFixed(1)} h</span>
                  </div>
                  <div className="mt-3 flex items-end justify-between gap-2">
                    <div><span className="block text-[9px] text-[var(--ink-muted)]">Stok saat ini</span><span className="mono text-[12px] font-semibold">{formatQty(item.stock)} / {formatQty(item.par)} {item.unit}</span></div>
                    <span className="mono text-[10px] text-[var(--ink-secondary)]">{formatIDR(item.lastPaid)}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <aside className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
          <section className="luma-panel p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div><h2 className="m-0 text-[14px]">Pengiriman aktif</h2><p className="mb-0 mt-1 text-[10px] text-[var(--ink-muted)]">Periksa sebelum pesanan ditutup</p></div>
              <span className="grid h-9 w-9 place-items-center rounded-[11px] bg-[var(--indigo-soft)] text-[var(--indigo)]"><Truck size={17} /></span>
            </div>
            <div className="mt-3 grid gap-2">
              <Link href="/orders/PO-KM-2026-0084" className="flex items-center justify-between gap-3 rounded-[12px] border border-[var(--border-hairline)] p-3 text-[var(--ink-primary)] no-underline transition hover:bg-[var(--bg-hover)]">
                <span><span className="block text-[11px] font-bold">PO-0084 · Timbang kurang</span><span className="mono mt-1 block text-[9px] text-[var(--ink-muted)]">Depot Sriwijaya · perlu tindakan</span></span><ArrowRight size={14} className="shrink-0 text-[var(--ink-muted)]" />
              </Link>
              <Link href="/orders/PO-KM-2026-0085" className="flex items-center justify-between gap-3 rounded-[12px] border border-[var(--border-hairline)] p-3 text-[var(--ink-primary)] no-underline transition hover:bg-[var(--bg-hover)]">
                <span><span className="block text-[11px] font-bold">PO-0085 · Resi perlu cek</span><span className="mono mt-1 block text-[9px] text-[var(--ink-muted)]">UD Makmur · dalam perjalanan</span></span><ArrowRight size={14} className="shrink-0 text-[var(--ink-muted)]" />
              </Link>
            </div>
          </section>

          <section className="luma-panel p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div><h2 className="m-0 text-[14px]">Pantauan harga</h2><p className="mb-0 mt-1 text-[10px] text-[var(--ink-muted)]">Harga terakhir melewati batas acuan</p></div>
              <ArrowDownRight size={17} className="text-[var(--berry)]" />
            </div>
            {priceSpikes.length > 0 ? priceSpikes.map((item) => {
              const delta = ((item.lastPaid / item.ceiling) - 1) * 100;
              return <Link key={item.code} href={`/inventory/${item.code}`} className="mt-3 flex items-center justify-between gap-3 rounded-[12px] border border-[var(--berry-border)] bg-[var(--berry-soft)] p-3 text-[var(--berry-text)] no-underline"><span><strong className="block text-[11px]">{item.name}</strong><span className="mono mt-1 block text-[9px]">{formatIDR(item.lastPaid)} · {item.ceilingType} {formatIDR(item.ceiling)}</span></span><span className="badge badge-danger mono">+{delta.toFixed(1)}%</span></Link>;
            }) : <div className="mt-3 rounded-[12px] bg-[var(--olive-soft)] p-3 text-[11px] text-[var(--olive-text)]">Semua harga masih di bawah batas acuan.</div>}
            <div className="mt-4 border-t border-[var(--border-hairline)] pt-3">
              <h3 className="mb-2 text-[11px]">Peringatan risiko terbaru</h3>
              <Link href="/sourcing/investigations/inv-001" className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[var(--berry-text)] no-underline">Pemasok berisiko · DP penuh <ArrowRight size={13} /></Link>
              <Link href="/watchlist" className="mt-2 flex items-center justify-between gap-2 text-[11px] font-semibold text-[var(--amber-text)] no-underline">UD Berkah Jaya · perlu verifikasi <ArrowRight size={13} /></Link>
            </div>
          </section>
        </aside>
      </div>

      {logOpen && (
        <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setLogOpen(false); }}>
          <form role="dialog" aria-modal="true" aria-labelledby="usage-title" noValidate onSubmit={logUsage} className="dialog-card">
            <div className="flex items-start justify-between gap-4">
              <div><span className="mono text-[9px] font-bold tracking-[.12em] text-[var(--amber-text)]">CATAT PEMAKAIAN</span><h2 id="usage-title" className="mb-0 mt-2 text-[21px] tracking-[-.04em]">Kurangi stok bahan baku</h2><p className="mb-0 mt-1 text-[11px] text-[var(--ink-muted)]">Perubahan disimpan di ledger lokal warung.</p></div>
              <button type="button" aria-label="Tutup" onClick={() => setLogOpen(false)} className="grid h-8 w-8 shrink-0 place-items-center rounded-[9px] text-[var(--ink-muted)] hover:bg-[var(--bg-hover)]"><X size={16} /></button>
            </div>
            <label htmlFor="usage-item" className="mt-5 block text-[11px] font-bold">Bahan baku</label>
            <select id="usage-item" value={selectedCode} onChange={(event) => { setSelectedCode(event.target.value); setQuantityError(""); }} className="form-control">
              {state.inventory.map((item) => <option key={item.code} value={item.code}>{item.name} · {formatQty(item.stock)} {item.unit} tersedia</option>)}
            </select>
            <label htmlFor="usage-quantity" className="mt-4 block text-[11px] font-bold">Jumlah terpakai {selectedItem ? `(${selectedItem.unit})` : ""}</label>
            <input id="usage-quantity" type="number" min="0.1" step="0.1" inputMode="decimal" value={quantity} onChange={(event) => { setQuantity(event.target.value); setQuantityError(""); }} aria-invalid={Boolean(quantityError)} aria-describedby={quantityError ? "usage-error" : undefined} className="form-control" placeholder="Contoh: 1,5" />
            {quantityError && <p id="usage-error" className="form-error mb-0 mt-1.5">{quantityError}</p>}
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button type="button" onClick={() => setLogOpen(false)} className="btn justify-center">Batal</button>
              <button type="submit" className="btn btn-primary justify-center"><Boxes size={15} /> Simpan pemakaian</button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
