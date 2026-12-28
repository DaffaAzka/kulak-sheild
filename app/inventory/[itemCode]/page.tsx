"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowDownRight, ArrowLeft, ArrowRight, Boxes, CircleDollarSign, Clock3, PackageCheck, ShieldAlert, X } from "lucide-react";
import { useAppState } from "@/src/lib/store";
import { daysLeft, formatIDR, formatQty } from "@/src/lib/format";
import { useToast } from "@/src/components/ui/Toast";

const priceHistory = [0.79, 0.73, 0.77, 0.68, 0.84, 0.76, 1];

export default function ItemDetailPage() {
  const { itemCode } = useParams<{ itemCode: string }>();
  const { state, dispatch } = useAppState();
  const showToast = useToast();
  const item = state.inventory.find((entry) => entry.code === itemCode);
  const [logOpen, setLogOpen] = useState(false);
  const [quantity, setQuantity] = useState("");
  const [quantityError, setQuantityError] = useState("");

  if (!item) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-[520px] flex-col items-center justify-center px-5 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-[18px] bg-[var(--amber-soft)] text-[var(--amber-text)]"><Boxes size={23} /></span>
        <h1 className="mb-2 mt-4 text-[22px]">Bahan baku tidak ditemukan</h1>
        <p className="mb-5 mt-0 text-[12px] leading-6 text-[var(--ink-muted)]">Kode ini tidak ada di buku stok warung saat ini. Bahan baru mungkin sudah dihapus dari data demo.</p>
        <Link href="/inventory" className="btn btn-primary"><ArrowLeft size={14} /> Kembali ke persediaan</Link>
      </main>
    );
  }

  const days = daysLeft(item.stock, item.burn);
  const delta = (item.lastPaid / item.ceiling - 1) * 100;
  const stockPercent = Math.min(100, Math.max(0, (item.stock / item.par) * 100));
  const maxPrice = Math.max(item.ceiling, item.lastPaid) * 1.08;
  const ceilingLine = Math.max(2, 100 - (item.ceiling / maxPrice) * 100);

  const recordUsage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const qty = Number(quantity);
    if (!Number.isFinite(qty) || qty <= 0) {
      setQuantityError("Masukkan jumlah pemakaian lebih dari 0.");
      return;
    }
    if (qty > item.stock) {
      setQuantityError(`Jumlah melebihi stok tersedia (${formatQty(item.stock)} ${item.unit}).`);
      return;
    }
    dispatch({ type: "USE_STOCK", code: item.code, qty });
    showToast(`${formatQty(qty)} ${item.unit} ${item.name} dicatat sebagai pemakaian.`);
    setLogOpen(false);
    setQuantity("");
    setQuantityError("");
  };

  return (
    <main className="space-y-5">
      <Link href="/inventory" className="inline-flex items-center gap-2 text-[11px] font-bold text-[var(--ink-muted)] no-underline hover:text-[var(--ink-primary)]">
        <ArrowLeft size={14} /> Semua bahan baku <span className="text-[var(--border-strong)]">/</span> <span className="mono">{item.code}</span>
      </Link>

      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--olive-border)] bg-[var(--olive-soft)] px-2.5 py-1 text-[9px] font-bold text-[var(--olive-text)]"><span className="h-1.5 w-1.5 rounded-full bg-[var(--olive)]" /> CATATAN PERSEDIAAN</span>
          <h1 className="mb-1 mt-3 truncate text-[25px] tracking-[-.045em] sm:text-[31px]">{item.name}</h1>
          <div className="mono text-[10px] text-[var(--ink-muted)]">{item.code} <span className="px-1">·</span> {item.unit} <span className="px-1">·</span> {state.storeName}</div>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => { setLogOpen(true); setQuantityError(""); }} className="btn justify-center"><Boxes size={15} /> Catat pemakaian</button>
          <Link href="/sourcing" className="btn btn-primary justify-center"><ShieldAlert size={15} /> Cari pemasok aman</Link>
        </div>
      </header>

      <section aria-label="Ringkasan bahan baku" className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {[
          { label: "Stok tersedia", value: `${formatQty(item.stock)} ${item.unit}`, icon: Boxes, tone: "amber" },
          { label: "Perkiraan sisa", value: `${days.toFixed(1)} hari`, icon: Clock3, tone: days < state.alertBuffer ? "berry" : "olive" },
          { label: "Terpakai per hari", value: `${formatQty(item.burn)} ${item.unit}`, icon: PackageCheck, tone: "indigo" },
          { label: "Harga terakhir", value: formatIDR(item.lastPaid), icon: CircleDollarSign, tone: delta > 0 ? "berry" : "olive" },
        ].map(({ label, value, icon: Icon, tone }) => (
          <article key={label} className="luma-panel min-w-0 p-3.5 sm:p-4">
            <div className="flex items-center justify-between gap-1.5"><span className="text-[9px] font-semibold leading-4 text-[var(--ink-muted)] sm:text-[10px]">{label}</span><Icon size={15} className={tone === "amber" ? "text-[var(--amber-text)]" : tone === "berry" ? "text-[var(--berry)]" : tone === "indigo" ? "text-[var(--indigo)]" : "text-[var(--olive-text)]"} /></div>
            <div className="mono mt-3 truncate text-[15px] font-bold tracking-[-.04em] sm:text-[18px]">{value}</div>
          </article>
        ))}
      </section>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(280px,.85fr)]">
        <section className="luma-panel p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><h2 className="m-0 text-[15px]">Harga terakhir vs batas acuan</h2><p className="mb-0 mt-1 text-[10px] text-[var(--ink-muted)]">Perbandingan relatif ilustratif · {item.ceilingType} {formatIDR(item.ceiling)}</p></div>
            <span className={`badge ${delta > 0 ? "badge-danger" : "badge-safe"}`}><ArrowDownRight size={12} /> {delta >= 0 ? "+" : ""}{delta.toFixed(1)}% dari batas</span>
          </div>
          <div className="relative mt-6 h-[190px] rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 pb-4 pt-3 sm:h-[228px] sm:px-6">
            <div className="absolute inset-x-4 border-t border-dashed border-[var(--amber)] sm:inset-x-6" style={{ top: `${ceilingLine}%` }}>
              <span className="absolute right-0 -top-[18px] rounded-[5px] bg-[var(--amber-soft)] px-1.5 py-0.5 text-[8px] font-bold text-[var(--amber-text)]">{item.ceilingType} {formatIDR(item.ceiling)}</span>
            </div>
            <div className="relative flex h-full items-end gap-2 sm:gap-4" role="img" aria-label={`Grafik ilustratif harga, harga terakhir ${formatIDR(item.lastPaid)} dan batas ${formatIDR(item.ceiling)}`}>
              {priceHistory.map((ratio, index) => {
                const value = index === priceHistory.length - 1 ? item.lastPaid : item.ceiling * ratio;
                const height = Math.max(8, (value / maxPrice) * 100);
                const overLimit = value > item.ceiling;
                return (
                  <div key={index} className="flex h-full flex-1 flex-col justify-end">
                    <div className={`w-full rounded-t-[7px] opacity-90 ${overLimit ? "bg-[var(--berry)]" : "bg-[var(--olive)]"}`} style={{ height: `${height}%` }} title={formatIDR(value)} />
                    <span className="mt-2 text-center text-[8px] text-[var(--ink-muted)]">{["1 Des", "5 Des", "10 Des", "15 Des", "20 Des", "25 Des", "Kini"][index]}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[var(--ink-muted)]"><span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[var(--olive)]" /> Dalam batas</span><span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[var(--berry)]" /> Di atas batas</span></div>
            <span className="mono font-semibold text-[var(--ink-primary)]">Terakhir {formatIDR(item.lastPaid)}</span>
          </div>
        </section>

        <aside className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
          <section className="luma-panel p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div><h2 className="m-0 text-[14px]">Kondisi stok</h2><p className="mb-0 mt-1 text-[10px] text-[var(--ink-muted)]">Dibandingkan dengan batas minimum</p></div>
              <span className={`badge ${days < state.alertBuffer ? "badge-amber" : "badge-safe"}`}>{days < state.alertBuffer ? "PERLU RESTOCK" : "CUKUP"}</span>
            </div>
            <div className="mt-5 flex items-end justify-between gap-3">
              <div><div className="mono text-[25px] font-bold tracking-[-.05em]">{formatQty(item.stock)} <span className="text-[12px] font-medium text-[var(--ink-muted)]">{item.unit}</span></div><div className="mt-1 text-[10px] text-[var(--ink-muted)]">Batas minimum {formatQty(item.par)} {item.unit}</div></div>
              <span className="mono text-[11px] font-semibold text-[var(--ink-secondary)]">{stockPercent.toFixed(0)}%</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--bg-subtle)]"><div className={`h-full rounded-full ${days < state.alertBuffer ? "bg-[var(--amber)]" : "bg-[var(--olive)]"}`} style={{ width: `${stockPercent}%` }} /></div>
            <div className="mt-3 flex justify-between text-[9px] text-[var(--ink-muted)]"><span>0 {item.unit}</span><span>{formatQty(item.par)} {item.unit} · batas minimum</span></div>
            <div className="mt-4 rounded-[12px] bg-[var(--amber-soft)] p-3 text-[10px] leading-5 text-[var(--amber-text)]">Dengan pemakaian saat ini, persediaan diperkirakan cukup untuk <strong>{days.toFixed(1)} hari</strong>.</div>
          </section>

          <section className="luma-panel p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2"><div><h2 className="m-0 text-[14px]">Patokan harga</h2><p className="mb-0 mt-1 text-[10px] text-[var(--ink-muted)]">Harga beli untuk keputusan restock</p></div><CircleDollarSign size={17} className="text-[var(--olive-text)]" /></div>
            <div className="mt-3 divide-y divide-[var(--border-hairline)]">
              <div className="flex items-center justify-between gap-2 py-3"><span className="text-[10px] text-[var(--ink-muted)]">Rata-rata pembelian</span><span className="mono text-[11px] font-semibold">{formatIDR(item.avg)}</span></div>
              <div className="flex items-center justify-between gap-2 py-3"><span className="text-[10px] text-[var(--ink-muted)]">Batas resmi {item.ceilingType}</span><span className="mono text-[11px] font-semibold">{formatIDR(item.ceiling)}</span></div>
              <div className="flex items-center justify-between gap-2 py-3"><span className="text-[10px] text-[var(--ink-muted)]">Selisih dari batas</span><span className={`mono text-[11px] font-bold ${delta > 0 ? "text-[var(--berry-text)]" : "text-[var(--olive-text)]"}`}>{delta >= 0 ? "+" : ""}{delta.toFixed(1)}%</span></div>
            </div>
            <Link href="/sourcing" className="btn btn-primary mt-2 w-full justify-center"><ShieldAlert size={14} /> Bandingkan pemasok aman <ArrowRight size={13} /></Link>
          </section>
        </aside>
      </div>

      <section className="luma-panel overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-4 py-4 sm:px-5">
          <div><h2 className="m-0 text-[14px]">Ringkasan operasional</h2><p className="mb-0 mt-1 text-[10px] text-[var(--ink-muted)]">Angka buku stok demo saat ini</p></div>
          <Link href="/inventory" className="inline-flex items-center gap-1 text-[10px] font-bold text-[var(--amber-text)] no-underline">Kembali ke stok <ArrowRight size={12} /></Link>
        </div>
        <div className="grid sm:grid-cols-3">
          {[
            { label: "Stok tersedia", value: `${formatQty(item.stock)} ${item.unit}`, note: "Jumlah tercatat saat ini" },
            { label: "Batas stok minimum", value: `${formatQty(item.par)} ${item.unit}`, note: "Target pengingat restock" },
            { label: "Rata-rata pemakaian", value: `${formatQty(item.burn)} ${item.unit} / hari`, note: "Digunakan untuk hitung sisa hari" },
          ].map((row, index) => (
            <div key={row.label} className={`p-4 sm:p-5 ${index > 0 ? "border-t border-[var(--border-hairline)] sm:border-l sm:border-t-0" : ""}`}>
              <div className="text-[10px] font-semibold text-[var(--ink-muted)]">{row.label}</div>
              <div className="mono mt-2 text-[15px] font-bold">{row.value}</div>
              <div className="mt-1 text-[9px] text-[var(--ink-muted)]">{row.note}</div>
            </div>
          ))}
        </div>
      </section>

      {logOpen && (
        <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setLogOpen(false); }}>
          <form role="dialog" aria-modal="true" aria-labelledby="detail-usage-title" noValidate onSubmit={recordUsage} className="dialog-card">
            <div className="flex items-start justify-between gap-4">
              <div><span className="mono text-[9px] font-bold tracking-[.12em] text-[var(--amber-text)]">PERUBAHAN PERSEDIAAN</span><h2 id="detail-usage-title" className="mb-0 mt-2 text-[21px] tracking-[-.04em]">Catat stok terpakai</h2><p className="mb-0 mt-1 text-[11px] text-[var(--ink-muted)]">{item.name} · tersedia {formatQty(item.stock)} {item.unit}</p></div>
              <button type="button" aria-label="Tutup" onClick={() => setLogOpen(false)} className="grid h-8 w-8 shrink-0 place-items-center rounded-[9px] text-[var(--ink-muted)] hover:bg-[var(--bg-hover)]"><X size={16} /></button>
            </div>
            <label htmlFor="detail-usage-quantity" className="mt-5 block text-[11px] font-bold">Jumlah terpakai ({item.unit})</label>
            <input id="detail-usage-quantity" type="number" min="0.1" step="0.1" inputMode="decimal" value={quantity} onChange={(event) => { setQuantity(event.target.value); setQuantityError(""); }} aria-invalid={Boolean(quantityError)} aria-describedby={quantityError ? "detail-usage-error" : undefined} className="form-control" placeholder="Contoh: 1,5" />
            {quantityError && <p id="detail-usage-error" className="form-error mb-0 mt-1.5">{quantityError}</p>}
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
