"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowDownToLine, ArrowRight, Check, Plus, Search, X } from "lucide-react";
import { useAppState } from "@/src/lib/store";
import { daysLeft, formatIDR, formatQty } from "@/src/lib/format";
import { useToast } from "@/src/components/ui/Toast";

type InventoryFilter = "Semua" | "Stok rendah" | "Harga naik" | "Cukup";
type NewItemFields = { name: string; unit: string; stock: string; par: string; burn: string; price: string };
const initialNewItem: NewItemFields = { name: "", unit: "kg", stock: "0", par: "", burn: "", price: "" };

function csvCell(value: string | number) {
  const text = String(value);
  const safeText = /^[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safeText.replace(/"/g, '""')}"`;
}

export default function InventoryPage() {
  const { state, dispatch } = useAppState();
  const showToast = useToast();
  const [filter, setFilter] = useState<InventoryFilter>("Semua");
  const [query, setQuery] = useState("");
  const [used, setUsed] = useState<Record<string, string>>({});
  const [usageErrors, setUsageErrors] = useState<Record<string, string>>({});
  const [addOpen, setAddOpen] = useState(false);
  const [newItem, setNewItem] = useState<NewItemFields>(initialNewItem);
  const [addError, setAddError] = useState("");

  const lowStockCount = state.inventory.filter((item) => daysLeft(item.stock, item.burn) < state.alertBuffer).length;
  const priceSpikeCount = state.inventory.filter((item) => item.lastPaid > item.ceiling).length;
  const visible = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("id-ID");
    return state.inventory.filter((item) => {
      const days = daysLeft(item.stock, item.burn);
      const matchesFilter = filter === "Semua"
        || (filter === "Stok rendah" && days < state.alertBuffer)
        || (filter === "Harga naik" && item.lastPaid > item.ceiling)
        || (filter === "Cukup" && days >= state.alertBuffer);
      const matchesQuery = !normalizedQuery || `${item.name} ${item.code}`.toLocaleLowerCase("id-ID").includes(normalizedQuery);
      return matchesFilter && matchesQuery;
    });
  }, [filter, query, state.alertBuffer, state.inventory]);

  const recordUsage = (code: string) => {
    const item = state.inventory.find((entry) => entry.code === code);
    const quantity = Number(used[code]);
    if (!item) return;
    if (!Number.isFinite(quantity) || quantity <= 0) {
      setUsageErrors((current) => ({ ...current, [code]: "Masukkan jumlah lebih dari 0." }));
      return;
    }
    if (quantity > item.stock) {
      setUsageErrors((current) => ({ ...current, [code]: `Maksimal ${formatQty(item.stock)} ${item.unit}.` }));
      return;
    }
    dispatch({ type: "USE_STOCK", code, qty: quantity });
    setUsed((current) => ({ ...current, [code]: "" }));
    setUsageErrors((current) => ({ ...current, [code]: "" }));
    showToast(`${formatQty(quantity)} ${item.unit} ${item.name} dicatat sebagai pemakaian.`);
  };

  const exportCsv = () => {
    const headers = ["Kode", "Nama bahan baku", "Stok", "Satuan", "Stok minimum", "Pemakaian per hari", "Harga terakhir", "Rata-rata", "Batas harga"];
    const rows = state.inventory.map((item) => [item.code, item.name, item.stock, item.unit, item.par, item.burn, item.lastPaid, item.avg, `${item.ceilingType} ${item.ceiling}`]);
    const csv = [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
    const file = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "kemas-inventory.csv";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    showToast("CSV persediaan berhasil diunduh.");
  };

  const addInventoryItem = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = newItem.name.trim();
    const stock = Number(newItem.stock);
    const par = Number(newItem.par);
    const burn = Number(newItem.burn);
    const price = Number(newItem.price);
    if (name.length < 2) return setAddError("Nama bahan baku minimal 2 karakter.");
    if (!newItem.unit.trim()) return setAddError("Pilih satuan bahan baku.");
    if (!Number.isFinite(stock) || stock < 0) return setAddError("Stok awal tidak boleh kurang dari 0.");
    if (!Number.isFinite(par) || par <= 0) return setAddError("Batas stok harus lebih dari 0.");
    if (!Number.isFinite(burn) || burn <= 0) return setAddError("Pemakaian harian harus lebih dari 0.");
    if (!Number.isFinite(price) || price <= 0) return setAddError("Harga terakhir harus lebih dari 0.");
    const code = name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z0-9]+/g, "_").replace(/^_|_$/g, "");
    if (!code || state.inventory.some((item) => item.code === code)) return setAddError("Bahan baku dengan nama/kode ini sudah ada.");
    dispatch({
      type: "ADD_INVENTORY_ITEM",
      item: { code, name, unit: newItem.unit.trim(), stock, par, burn, lastPaid: price, avg: price, ceiling: price, ceilingType: "HAP" },
    });
    showToast(`${name} ditambahkan ke persediaan lokal.`);
    setAddOpen(false);
    setNewItem(initialNewItem);
    setAddError("");
  };

  const filters: { label: InventoryFilter; count?: number }[] = [
    { label: "Semua" },
    { label: "Stok rendah", count: lowStockCount },
    { label: "Harga naik", count: priceSpikeCount },
    { label: "Cukup" },
  ];

  return (
    <main className="space-y-5">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[.13em] text-[var(--amber-text)]">BUKU STOK LOKAL</span>
          <h1 className="mb-0 mt-2 text-[25px] tracking-[-.045em] sm:text-[30px]">Bahan baku</h1>
          <p className="mb-0 mt-1 text-[11px] text-[var(--ink-muted)]">{state.inventory.length} komoditas · diperbarui sesuai pemakaian dan penerimaan</p>
        </div>
        <div className="flex gap-2">
          <button type="button" className="btn justify-center" onClick={exportCsv}><ArrowDownToLine size={15} /> Ekspor CSV</button>
          <button type="button" className="btn btn-primary justify-center" onClick={() => { setAddOpen(true); setAddError(""); }}><Plus size={15} /> Tambah bahan</button>
        </div>
      </header>

      <section className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {[
          { label: "Total bahan", value: state.inventory.length, tone: "var(--indigo)" },
          { label: "Perlu diperhatikan", value: lowStockCount, tone: "var(--amber-text)" },
          { label: "Harga di atas batas", value: priceSpikeCount, tone: "var(--berry-text)" },
        ].map((summary) => (
          <div key={summary.label} className="luma-panel p-3.5 sm:p-4">
            <div className="text-[9px] leading-4 text-[var(--ink-muted)] sm:text-[11px]">{summary.label}</div>
            <div className="mono mt-1.5 text-[20px] font-bold sm:text-[24px]" style={{ color: summary.tone }}>{summary.value}</div>
          </div>
        ))}
      </section>

      <section className="luma-panel p-3 sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div role="group" aria-label="Filter stok" className="flex gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {filters.map(({ label, count }) => (
              <button key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)} className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-[10px] border px-3 text-[11px] font-bold transition ${filter === label ? "border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-surface)]" : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)]"}`}>
                {label}{count !== undefined && <span className={`mono text-[9px] ${filter === label ? "opacity-75" : "text-[var(--ink-muted)]"}`}>{count}</span>}
              </button>
            ))}
          </div>
          <label className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-[11px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-[var(--ink-muted)] focus-within:border-[var(--indigo)]">
            <Search size={15} className="shrink-0" />
            <input aria-label="Cari bahan baku" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari nama atau kode bahan baku..." className="min-w-0 flex-1 bg-transparent text-[12px] text-[var(--ink-primary)] outline-none placeholder:text-[var(--ink-muted)]" />
            {query && <button type="button" aria-label="Hapus pencarian" onClick={() => setQuery("")} className="grid h-6 w-6 place-items-center rounded-full hover:bg-[var(--bg-hover)]"><X size={13} /></button>}
          </label>
          <span className="hidden whitespace-nowrap text-[10px] text-[var(--ink-muted)] lg:block">{visible.length} hasil</span>
        </div>
      </section>

      <section aria-label="Persediaan bahan baku" className="luma-panel overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-4 py-3.5 sm:px-5">
          <div><h2 className="m-0 text-[14px]">Persediaan warung</h2><p className="mb-0 mt-1 text-[10px] text-[var(--ink-muted)]">Stok dan batas harga diperbarui di perangkat ini</p></div>
          <span className="mono text-[10px] text-[var(--ink-muted)]">{visible.length} / {state.inventory.length}</span>
        </div>
        {visible.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <span className="mx-auto grid h-11 w-11 place-items-center rounded-[14px] bg-[var(--bg-subtle)] text-[var(--ink-muted)]"><Search size={18} /></span>
            <h3 className="mb-1 mt-3 text-[14px]">Bahan baku tidak ditemukan</h3>
            <p className="m-0 text-[11px] text-[var(--ink-muted)]">Coba kata kunci atau filter yang berbeda.</p>
          </div>
        ) : (
          <>
            <div className="hidden lg:block">
              <div className="table-wrap">
                <table className="data-table">
                  <thead><tr><th>Bahan baku</th><th>Stok / batas minimum</th><th>Terpakai / hari</th><th>Sisa hari</th><th>Harga terakhir / rata-rata</th><th>HET / HAP</th><th>Catat pemakaian</th></tr></thead>
                  <tbody>
                    {visible.map((item) => {
                      const days = daysLeft(item.stock, item.burn);
                      const delta = (item.lastPaid / item.ceiling - 1) * 100;
                      const stockPercent = Math.min(100, Math.max(0, (item.stock / item.par) * 100));
                      return (
                        <tr key={item.code}>
                          <td><Link href={`/inventory/${item.code}`} className="font-bold text-[var(--ink-primary)] no-underline hover:text-[var(--amber-text)]">{item.name}</Link><div className="mono mt-1 text-[9px] text-[var(--ink-muted)]">{item.code}</div></td>
                          <td className="min-w-[150px]"><div className="mono text-[11px]">{formatQty(item.stock)} <span className="text-[var(--ink-muted)]">/ {formatQty(item.par)} {item.unit}</span></div><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--bg-subtle)]"><div className={`h-full rounded-full ${days < state.alertBuffer ? "bg-[var(--amber)]" : "bg-[var(--olive)]"}`} style={{ width: `${stockPercent}%` }} /></div></td>
                          <td className="mono text-[11px]">{formatQty(item.burn)} {item.unit}</td>
                          <td><span className={`badge mono ${days < 2 ? "badge-danger" : days < state.alertBuffer ? "badge-amber" : "badge-safe"}`}>{days.toFixed(1)} h</span></td>
                          <td className="mono text-[10px]">{formatIDR(item.lastPaid)}<div className="mt-1 text-[9px] text-[var(--ink-muted)]">Rata-rata {formatIDR(item.avg)}</div></td>
                          <td><span className="mono text-[10px]">{item.ceilingType} {formatIDR(item.ceiling)}</span><div className={`mono mt-1 text-[9px] ${delta > 0 ? "text-[var(--berry-text)]" : "text-[var(--olive-text)]"}`}>{delta >= 0 ? "+" : ""}{delta.toFixed(1)}%</div></td>
                          <td className="min-w-[155px]">
                            <div className="flex items-center gap-1.5">
                              <input aria-label={`Jumlah pemakaian ${item.name}`} type="number" min="0.1" step="0.1" inputMode="decimal" value={used[item.code] ?? ""} onChange={(event) => { setUsed((current) => ({ ...current, [item.code]: event.target.value })); setUsageErrors((current) => ({ ...current, [item.code]: "" })); }} className="h-8 w-[68px] rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 text-[11px] text-[var(--ink-primary)]" placeholder="Jumlah" />
                              <button type="button" aria-label={`Simpan pemakaian ${item.name}`} onClick={() => recordUsage(item.code)} className="btn min-h-[32px] rounded-[8px] px-2 text-[10px]"><Check size={12} /> Simpan</button>
                            </div>
                            {usageErrors[item.code] && <p className="form-error mb-0 mt-1">{usageErrors[item.code]}</p>}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid gap-3 p-3 lg:hidden sm:p-4">
              {visible.map((item) => {
                const days = daysLeft(item.stock, item.burn);
                const delta = (item.lastPaid / item.ceiling - 1) * 100;
                const stockPercent = Math.min(100, Math.max(0, (item.stock / item.par) * 100));
                return (
                  <article key={item.code} className="rounded-[15px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 sm:p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link href={`/inventory/${item.code}`} className="block truncate text-[13px] font-bold text-[var(--ink-primary)] no-underline">{item.name}</Link>
                        <span className="mono mt-1 block text-[9px] text-[var(--ink-muted)]">{item.code}</span>
                      </div>
                      <span className={`badge mono ${days < 2 ? "badge-danger" : days < state.alertBuffer ? "badge-amber" : "badge-safe"}`}>{days.toFixed(1)} hari</span>
                    </div>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--bg-subtle)]"><div className={`h-full rounded-full ${days < state.alertBuffer ? "bg-[var(--amber)]" : "bg-[var(--olive)]"}`} style={{ width: `${stockPercent}%` }} /></div>
                    <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-3">
                      <div><span className="block text-[9px] text-[var(--ink-muted)]">Stok saat ini / batas</span><span className="mono text-[11px] font-semibold">{formatQty(item.stock)} / {formatQty(item.par)} {item.unit}</span></div>
                      <div><span className="block text-[9px] text-[var(--ink-muted)]">Pemakaian harian</span><span className="mono text-[11px] font-semibold">{formatQty(item.burn)} {item.unit}</span></div>
                      <div><span className="block text-[9px] text-[var(--ink-muted)]">Harga terakhir / rata-rata</span><span className="mono text-[10px] font-semibold">{formatIDR(item.lastPaid)} <span className="text-[var(--ink-muted)]">/ {formatIDR(item.avg)}</span></span></div>
                      <div><span className="block text-[9px] text-[var(--ink-muted)]">{item.ceilingType} / HAP</span><span className={`mono text-[10px] font-semibold ${delta > 0 ? "text-[var(--berry-text)]" : "text-[var(--olive-text)]"}`}>{formatIDR(item.ceiling)} · {delta >= 0 ? "+" : ""}{delta.toFixed(1)}%</span></div>
                    </div>
                    <div className="mt-3 flex items-end gap-2 border-t border-[var(--border-hairline)] pt-3">
                      <label className="min-w-0 flex-1 text-[9px] font-semibold text-[var(--ink-muted)]">Catat pemakaian
                        <input aria-label={`Jumlah pemakaian ${item.name}`} type="number" min="0.1" step="0.1" inputMode="decimal" value={used[item.code] ?? ""} onChange={(event) => { setUsed((current) => ({ ...current, [item.code]: event.target.value })); setUsageErrors((current) => ({ ...current, [item.code]: "" })); }} className="form-control mt-1 h-9" placeholder={`Jumlah (${item.unit})`} />
                      </label>
                      <button type="button" onClick={() => recordUsage(item.code)} className="btn btn-primary h-9 min-h-9 shrink-0 rounded-[10px] px-3 text-[10px]"><Check size={13} /> Catat</button>
                    </div>
                    {usageErrors[item.code] && <p className="form-error mb-0 mt-1.5">{usageErrors[item.code]}</p>}
                    <Link href={`/inventory/${item.code}`} className="mt-3 inline-flex items-center gap-1 text-[10px] font-bold text-[var(--amber-text)] no-underline">Lihat detail <ArrowRight size={12} /></Link>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </section>

      {addOpen && (
        <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setAddOpen(false); }}>
          <form role="dialog" aria-modal="true" aria-labelledby="add-item-title" noValidate onSubmit={addInventoryItem} className="dialog-card">
            <div className="flex items-start justify-between gap-4">
              <div><span className="mono text-[9px] font-bold tracking-[.12em] text-[var(--amber-text)]">BUKU STOK LOKAL</span><h2 id="add-item-title" className="mb-0 mt-2 text-[21px] tracking-[-.04em]">Tambah bahan baku</h2><p className="mb-0 mt-1 text-[11px] text-[var(--ink-muted)]">Bahan baru disimpan hanya di workspace demo ini.</p></div>
              <button type="button" aria-label="Tutup" onClick={() => setAddOpen(false)} className="grid h-8 w-8 shrink-0 place-items-center rounded-[9px] text-[var(--ink-muted)] hover:bg-[var(--bg-hover)]"><X size={16} /></button>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <label className="sm:col-span-2 text-[11px] font-bold">Nama bahan baku
                <input autoFocus value={newItem.name} onChange={(event) => { setNewItem((current) => ({ ...current, name: event.target.value })); setAddError(""); }} className="form-control" placeholder="Contoh: Tepung terigu" />
              </label>
              <label className="text-[11px] font-bold">Satuan
                <select value={newItem.unit} onChange={(event) => setNewItem((current) => ({ ...current, unit: event.target.value }))} className="form-control"><option value="kg">Kilogram (kg)</option><option value="L">Liter (L)</option><option value="pcs">Buah (pcs)</option><option value="pack">Paket (pack)</option></select>
              </label>
              <label className="text-[11px] font-bold">Stok awal
                <input type="number" min="0" step="0.1" value={newItem.stock} onChange={(event) => setNewItem((current) => ({ ...current, stock: event.target.value }))} className="form-control" />
              </label>
              <label className="text-[11px] font-bold">Batas stok minimum
                <input type="number" min="0.1" step="0.1" value={newItem.par} onChange={(event) => setNewItem((current) => ({ ...current, par: event.target.value }))} className="form-control" placeholder="Contoh: 10" />
              </label>
              <label className="text-[11px] font-bold">Pemakaian harian
                <input type="number" min="0.1" step="0.1" value={newItem.burn} onChange={(event) => setNewItem((current) => ({ ...current, burn: event.target.value }))} className="form-control" placeholder="Contoh: 2" />
              </label>
              <label className="text-[11px] font-bold sm:col-span-2">Harga terakhir (Rp)
                <input type="number" min="1" step="100" value={newItem.price} onChange={(event) => setNewItem((current) => ({ ...current, price: event.target.value }))} className="form-control" placeholder="Contoh: 15000" />
              </label>
            </div>
            {addError && <p role="alert" className="form-error mb-0 mt-3">{addError}</p>}
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button type="button" onClick={() => setAddOpen(false)} className="btn justify-center">Batal</button>
              <button type="submit" className="btn btn-primary justify-center"><Plus size={15} /> Tambahkan ke stok</button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
