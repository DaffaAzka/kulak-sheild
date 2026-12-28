"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  CircleDollarSign,
  FileText,
  LockKeyhole,
  PackageCheck,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Truck,
  X,
} from "lucide-react";
import { useAppState } from "@/src/lib/store";
import { formatIDR } from "@/src/lib/format";

type LineId = "rice" | "oil" | "sugar";
type PurchaseLine = {
  id: LineId;
  name: string;
  quantity: number;
  unit: "kg" | "L";
  supplierId: string;
  unitPrice: number;
  ceiling: number;
  ceilingName: "HET" | "HAP";
  freight: number;
};
type SupplierChoice = {
  supplierId: string;
  unitPrice: number;
  freight: number;
  note: string;
};
type PurchasePlan = {
  name: string;
  tag: string;
  description: string;
  accent: string;
  lines: PurchaseLine[];
};

const plans: PurchasePlan[] = [
  {
    name: "Trusted split",
    tag: "BEST VALUE",
    description: "Two known stops · COD / check before transfer",
    accent: "var(--olive)",
    lines: [
      { id: "rice", name: "Beras Medium Bulog SPHP", quantity: 50, unit: "kg", supplierId: "sup-sriwijaya", unitPrice: 12400, ceiling: 12500, ceilingName: "HET", freight: 15000 },
      { id: "oil", name: "Minyakita", quantity: 24, unit: "L", supplierId: "sup-makmur", unitPrice: 15400, ceiling: 15700, ceilingName: "HET", freight: 12000 },
      { id: "sugar", name: "Gula pasir curah", quantity: 10, unit: "kg", supplierId: "sup-makmur", unitPrice: 16900, ceiling: 17500, ceilingName: "HAP", freight: 0 },
    ],
  },
  {
    name: "One-stop COD",
    tag: "SIMPLE PICKUP",
    description: "One collection point · settle after counting",
    accent: "var(--indigo)",
    lines: [
      { id: "rice", name: "Beras Medium Bulog SPHP", quantity: 50, unit: "kg", supplierId: "sup-sriwijaya", unitPrice: 12500, ceiling: 12500, ceilingName: "HET", freight: 18000 },
      { id: "oil", name: "Minyakita", quantity: 24, unit: "L", supplierId: "sup-sriwijaya", unitPrice: 15700, ceiling: 15700, ceilingName: "HET", freight: 15000 },
      { id: "sugar", name: "Gula pasir curah", quantity: 10, unit: "kg", supplierId: "sup-sriwijaya", unitPrice: 17000, ceiling: 17500, ceilingName: "HAP", freight: 0 },
    ],
  },
  {
    name: "Buffer & bundle",
    tag: "EXTRA 5 KG",
    description: "Add sugar buffer stock · bundled drop-off",
    accent: "var(--amber-dot)",
    lines: [
      { id: "rice", name: "Beras Medium Bulog SPHP", quantity: 50, unit: "kg", supplierId: "sup-sriwijaya", unitPrice: 12400, ceiling: 12500, ceilingName: "HET", freight: 15000 },
      { id: "oil", name: "Minyakita", quantity: 24, unit: "L", supplierId: "sup-makmur", unitPrice: 15400, ceiling: 15700, ceilingName: "HET", freight: 0 },
      { id: "sugar", name: "Gula pasir curah", quantity: 15, unit: "kg", supplierId: "sup-makmur", unitPrice: 16900, ceiling: 17500, ceilingName: "HAP", freight: 0 },
    ],
  },
];

const choices: Record<LineId, SupplierChoice[]> = {
  rice: [
    { supplierId: "sup-sriwijaya", unitPrice: 12400, freight: 15000, note: "COD · 12 completed orders" },
    { supplierId: "sup-makmur", unitPrice: 12480, freight: 12000, note: "COD · 6 completed orders" },
    { supplierId: "sup-berkah", unitPrice: 12450, freight: 18000, note: "COD · 4 completed orders" },
  ],
  oil: [
    { supplierId: "sup-makmur", unitPrice: 15400, freight: 12000, note: "COD · holder verified" },
    { supplierId: "sup-sriwijaya", unitPrice: 15700, freight: 15000, note: "COD · 12 completed orders" },
    { supplierId: "sup-berkah", unitPrice: 15250, freight: 20000, note: "COD · 4 completed orders" },
    { supplierId: "sup-berkahjaya", unitPrice: 12800, freight: 20000, note: "Full deposit · probe required" },
  ],
  sugar: [
    { supplierId: "sup-makmur", unitPrice: 16900, freight: 0, note: "COD · bundled with oil" },
    { supplierId: "sup-berkah", unitPrice: 16750, freight: 20000, note: "COD · 4 completed orders" },
    { supplierId: "sup-sriwijaya", unitPrice: 17100, freight: 15000, note: "COD · 12 completed orders" },
  ],
};

const budget = 1200000;
const substituteLine: PurchaseLine = {
  id: "rice",
  name: "Beras IR 64 (substitute)",
  quantity: 20,
  unit: "kg",
  supplierId: "sup-berkah",
  unitPrice: 13100,
  ceiling: 13600,
  ceilingName: "HAP",
  freight: 0,
};

export default function RecommendationsPage() {
  const { state } = useAppState();
  const [selectedPlan, setSelectedPlan] = useState(0);
  const [substitute, setSubstitute] = useState(false);
  const [swaps, setSwaps] = useState<Partial<Record<LineId, SupplierChoice>>>({});
  const [swapTarget, setSwapTarget] = useState<LineId | null>(null);
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [poLocked, setPoLocked] = useState(false);
  const [quarantined, setQuarantined] = useState(false);
  const plan = plans[selectedPlan];

  const getSupplierName = (supplierId: string) =>
    state.suppliers.find((supplier) => supplier.id === supplierId)?.name ?? "Local supplier";

  const lines = useMemo(() => {
    const current = plan.lines.map((line) => {
      const replacement = swaps[line.id];
      const nextLine = replacement
        ? { ...line, supplierId: replacement.supplierId, unitPrice: replacement.unitPrice, freight: replacement.freight }
        : line;
      return substitute && line.id === "rice"
        ? { ...nextLine, quantity: nextLine.quantity - substituteLine.quantity }
        : nextLine;
    });
    if (substitute) current.splice(1, 0, substituteLine);
    return current;
  }, [plan, substitute, swaps]);

  const total = lines.reduce((sum, line) => sum + line.quantity * line.unitPrice + line.freight, 0);
  const budgetDifference = budget - total;
  const activeSwapLine = swapTarget ? lines.find((line) => line.id === swapTarget && !line.name.includes("substitute")) : undefined;

  const choosePlan = (index: number) => {
    if (poLocked) return;
    setSelectedPlan(index);
    setSwaps({});
    setSubstitute(false);
  };

  const lockPurchaseOrder = () => {
    setPoLocked(true);
    setReceiptOpen(true);
  };

  const chooseSupplier = (choice: SupplierChoice, line: PurchaseLine) => {
    const supplier = state.suppliers.find((item) => item.id === choice.supplierId);
    if (!supplier || supplier.risk >= 46 || choice.unitPrice > line.ceiling) return;
    setSwaps((current) => ({ ...current, [line.id]: choice }));
    setSwapTarget(null);
  };

  return (
    <main className="space-y-4 pb-28 md:pb-4">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--olive-text)]">
            <PackageCheck size={14} /> Kemas · buying plan
          </div>
          <h1 className="m-0 text-[24px] font-bold tracking-[-0.04em]">A safer basket, line by line.</h1>
          <p className="mb-0 mt-1 text-[12px] text-[var(--ink-muted)]">Pick a plan, compare trusted suppliers, then lock a local demo PO.</p>
        </div>
        {poLocked ? (
          <button type="button" className="btn btn-safe" onClick={() => setReceiptOpen(true)}><LockKeyhole size={14} /> PO locked</button>
        ) : (
          <span className="badge badge-agent">SIMULATED · NO PURCHASE IS SENT</span>
        )}
      </header>

      <section className="luma-hero-card grid gap-3 p-4 sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-[12px] font-bold">Active restock basket</div>
            <span className="badge badge-safe"><ShieldCheck size={12} /> 2 risky offers filtered</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[var(--ink-secondary)]">
            <span>50 kg Beras SPHP</span><span>24 L Minyakita</span><span>10 kg Gula curah</span>
            <span>Deliver to {state.kecamatan}</span>
          </div>
        </div>
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2">
          <div className="flex items-center gap-1.5 text-[10px] text-[var(--ink-muted)]"><CircleDollarSign size={13} /> Basket budget</div>
          <div className="mono mt-1 text-[15px] font-bold">{formatIDR(budget)}</div>
        </div>
      </section>

      <section className="grid gap-3 lg:grid-cols-3" aria-label="Recommendation strategies">
        {plans.map((option, index) => {
          const optionTotal = option.lines.reduce((sum, line) => sum + line.quantity * line.unitPrice + line.freight, 0);
          const chosen = index === selectedPlan;
          return (
            <button
              key={option.name}
              type="button"
              onClick={() => choosePlan(index)}
              disabled={poLocked}
              aria-pressed={chosen}
              className={`luma-panel relative overflow-hidden p-4 text-left transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70 ${chosen ? "ring-2 ring-[var(--olive-border)]" : ""}`}
            >
              <div className="absolute inset-x-0 top-0 h-1" style={{ background: chosen ? option.accent : "transparent" }} />
              <div className="flex items-center justify-between gap-2">
                <div className="text-[13px] font-bold">{option.name}</div>
                <span className={`badge ${index === 0 ? "badge-safe" : index === 1 ? "badge-agent" : "badge-amber"}`}>{option.tag}</span>
              </div>
              <div className="mono mt-4 text-[22px] font-extrabold tracking-[-0.04em]">{formatIDR(optionTotal)}</div>
              <div className="mt-1 text-[10px] leading-4 text-[var(--ink-muted)]">{option.description}</div>
              <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-[10px]">
                <span>{index === 0 ? "2 suppliers · trusted" : index === 1 ? "1 supplier · COD" : "2 suppliers · extra stock"}</span>
                {chosen ? <span className="flex items-center gap-1 font-bold text-[var(--olive-text)]"><Check size={12} /> Selected</span> : <span className="text-[var(--ink-muted)]">Select plan</span>}
              </div>
            </button>
          );
        })}
      </section>

      <section className="luma-panel overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-4 py-3">
          <div>
            <h2 className="m-0 text-[14px] font-bold">Supplier allocation</h2>
            <p className="mb-0 mt-0.5 text-[10px] text-[var(--ink-muted)]">Delivered line prices include estimated local freight.</p>
          </div>
          <span className="badge badge-safe"><BadgeCheck size={12} /> Trusted circle prioritized</span>
        </div>

        <div className="hidden overflow-x-auto md:block">
          <table className="data-table min-w-[820px]">
            <thead><tr><th>Item</th><th>Supplier</th><th>Quantity</th><th>Unit price</th><th>HET / HAP</th><th>Freight</th><th></th></tr></thead>
            <tbody>
              {lines.map((line, index) => (
                <tr key={`${line.id}-${line.name}-${index}`}>
                  <td><div className="font-bold">{line.name}</div><div className="mt-0.5 text-[10px] text-[var(--ink-muted)]">{index === 0 && selectedPlan === 2 ? "Bundle delivery" : "Current estimate"}</div></td>
                  <td><div className="font-medium">{getSupplierName(line.supplierId)}</div><div className="mt-0.5 text-[10px] text-[var(--olive-text)]">Verified · COD</div></td>
                  <td className="mono">{line.quantity} {line.unit}</td>
                  <td className="mono">{formatIDR(line.unitPrice)}/{line.unit}</td>
                  <td><span className="badge badge-safe">{line.ceilingName} · {formatIDR(line.ceiling)}</span></td>
                  <td className="mono">{line.freight ? formatIDR(line.freight) : "Included"}</td>
                  <td>
                    {line.name.includes("substitute") ? <span className="badge badge-amber">Substitute</span> : (
                      <button type="button" className="btn" disabled={poLocked} onClick={() => setSwapTarget(line.id)} style={{ minHeight: 30 }}>
                        <SlidersHorizontal size={12} /> Swap
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid gap-2 p-3 md:hidden">
          {lines.map((line, index) => (
            <article key={`${line.id}-${line.name}-${index}`} className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[12px] font-bold">{line.name}</div>
                  <div className="mt-1 text-[10px] text-[var(--ink-muted)]">{getSupplierName(line.supplierId)} · {line.quantity} {line.unit}</div>
                </div>
                <span className="badge badge-safe">{line.ceilingName}</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-[10px]">
                <div><div className="text-[var(--ink-muted)]">Unit price</div><div className="mono mt-0.5">{formatIDR(line.unitPrice)}/{line.unit}</div></div>
                <div><div className="text-[var(--ink-muted)]">Delivery</div><div className="mono mt-0.5">{line.freight ? formatIDR(line.freight) : "Included"}</div></div>
              </div>
              {!line.name.includes("substitute") && <button type="button" className="btn mt-3 w-full" disabled={poLocked} onClick={() => setSwapTarget(line.id)}><SlidersHorizontal size={12} /> Swap supplier</button>}
            </article>
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <label className="flex cursor-pointer items-start gap-2 text-[11px]">
            <input type="checkbox" checked={substitute} disabled={poLocked} onChange={(event) => setSubstitute(event.target.checked)} className="mt-0.5 accent-[var(--olive)]" />
            <span>
              <span className="font-bold">Use a smart substitute</span>
              <span className="block text-[10px] text-[var(--ink-muted)]">If SPHP is capped, replace 20 kg with Beras IR 64 from Toko Berkah.</span>
            </span>
          </label>
          <div className="text-[10px] text-[var(--ink-muted)]">Each chosen supplier is checked against its price ceiling.</div>
        </div>
      </section>

      <section className="sticky bottom-[76px] z-20 md:bottom-3">
        <div className="luma-hero-card flex flex-col gap-3 p-3 shadow-[0_14px_36px_rgba(35,39,25,.13)] sm:flex-row sm:items-center sm:justify-between sm:px-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <div>
              <div className="text-[10px] text-[var(--ink-muted)]">Estimated landed total</div>
              <div className="mono text-[17px] font-extrabold">{formatIDR(total)}</div>
            </div>
            <span className={`badge ${budgetDifference >= 0 ? "badge-safe" : "badge-amber"}`}>
              {budgetDifference >= 0 ? `${formatIDR(budgetDifference)} under budget` : `${formatIDR(Math.abs(budgetDifference))} over budget`}
            </span>
            <span className="hidden text-[10px] text-[var(--ink-muted)] lg:inline">No transfers are made in this demo.</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={quarantined ? "btn btn-danger" : "btn"} onClick={() => setQuarantined((value) => !value)}>
              <ShieldAlert size={13} /> {quarantined ? "Flagged locally" : "Quarantine offer"}
            </button>
            <button type="button" className="btn btn-primary" onClick={() => poLocked ? setReceiptOpen(true) : lockPurchaseOrder()}>
              {poLocked ? <><LockKeyhole size={14} /> View locked PO</> : <><ShieldCheck size={14} /> Approve & lock PO</>}
            </button>
          </div>
        </div>
      </section>

      {swapTarget && activeSwapLine && (
        <div
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSwapTarget(null);
          }}
          className="fixed inset-0 z-[80] flex items-end justify-center bg-[rgba(35,39,25,.34)] p-0 md:items-center md:p-4"
        >
          <section role="dialog" aria-modal="true" aria-labelledby="swap-title" className="luma-hero-card max-h-[86vh] w-full max-w-[540px] overflow-y-auto rounded-b-none p-4 md:rounded-[24px] md:p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--olive-text)]"><Truck size={13} /> Supplier swap</div>
                <h2 id="swap-title" className="mb-0 mt-1 text-[17px] font-bold">Choose {activeSwapLine.name}</h2>
                <p className="mb-0 mt-1 text-[10px] text-[var(--ink-muted)]">Only trusted options within the {activeSwapLine.ceilingName} ceiling can be selected.</p>
              </div>
              <button type="button" className="btn min-h-8 px-2" onClick={() => setSwapTarget(null)} aria-label="Close supplier selection"><X size={15} /></button>
            </div>
            <div className="mt-4 space-y-2">
              {choices[swapTarget].map((choice) => {
                const supplier = state.suppliers.find((item) => item.id === choice.supplierId);
                if (!supplier) return null;
                const tooExpensive = choice.unitPrice > activeSwapLine.ceiling;
                const trusted = supplier.risk < 46;
                const selected = activeSwapLine.supplierId === choice.supplierId && activeSwapLine.unitPrice === choice.unitPrice;
                return (
                  <article key={`${choice.supplierId}-${choice.unitPrice}`} className={`rounded-xl border p-3 ${selected ? "border-[var(--olive-border)] bg-[var(--olive-soft)]" : "border-[var(--border-hairline)] bg-[var(--bg-surface)]"}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-[12px] font-bold">{supplier.name}</div>
                        <div className="mt-0.5 text-[10px] text-[var(--ink-muted)]">{supplier.area} · {choice.note}</div>
                      </div>
                      <span className={`badge ${trusted ? "badge-safe" : "badge-danger"}`}>{trusted ? "Trusted" : "Probe required"}</span>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="text-[11px]"><span className="mono font-bold">{formatIDR(choice.unitPrice)}/{activeSwapLine.unit}</span><span className="mx-2 text-[var(--ink-muted)]">·</span><span className="mono text-[var(--ink-muted)]">Freight {choice.freight ? formatIDR(choice.freight) : "included"}</span></div>
                      <button
                        type="button"
                        className={selected ? "btn btn-primary" : "btn"}
                        disabled={!trusted || tooExpensive || poLocked}
                        onClick={() => chooseSupplier(choice, activeSwapLine)}
                        style={{ minHeight: 30 }}
                      >
                        {selected ? <><Check size={12} /> Selected</> : tooExpensive ? "Over ceiling" : trusted ? "Choose supplier" : "Not available"}
                      </button>
                    </div>
                    {tooExpensive && <div className="mt-1 text-[9px] text-[var(--danger-ink)]">Above {activeSwapLine.ceilingName} limit {formatIDR(activeSwapLine.ceiling)}/{activeSwapLine.unit}.</div>}
                  </article>
                );
              })}
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-[var(--amber-bg)] p-2.5 text-[10px] leading-4 text-[var(--amber-ink)]">
              <ShieldAlert size={13} className="shrink-0" /> A low quote alone is not enough: offers requiring full advance payment stay unavailable.
            </div>
          </section>
        </div>
      )}

      {receiptOpen && (
        <div
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setReceiptOpen(false);
          }}
          className="fixed inset-0 z-[90] grid place-items-center bg-[rgba(35,39,25,.38)] p-3 sm:p-5"
        >
          <section role="dialog" aria-modal="true" aria-labelledby="receipt-title" className="luma-hero-card max-h-[92vh] w-full max-w-[490px] overflow-y-auto p-4 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--olive-text)]"><FileText size={13} /> Kemas · purchase receipt</div>
                <h2 id="receipt-title" className="mb-0 mt-1 text-[18px] font-bold">{poLocked ? "Purchase order locked" : "Review purchase order"}</h2>
                <div className="mono mt-1 text-[11px] text-[var(--ink-muted)]">PO-KM-2026-0086 · LOCAL DEMO</div>
              </div>
              <button type="button" className="btn min-h-8 px-2" onClick={() => setReceiptOpen(false)} aria-label="Close receipt"><X size={15} /></button>
            </div>
            <div className="mt-4 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-canvas)] p-3">
              {lines.map((line, index) => (
                <div key={`${line.id}-${line.name}-${index}`} className="flex justify-between gap-3 border-b border-dashed border-[var(--border-hairline)] py-2 text-[10px]">
                  <span>{line.quantity} {line.unit} {line.name}<span className="block mt-0.5 text-[9px] text-[var(--ink-muted)]">{getSupplierName(line.supplierId)} · {formatIDR(line.unitPrice)}/{line.unit}</span></span>
                  <span className="mono shrink-0 font-bold">{formatIDR(line.quantity * line.unitPrice + line.freight)}</span>
                </div>
              ))}
              <div className="flex justify-between gap-2 pt-3 text-[10px]"><span>Estimated landed total</span><span className="mono font-bold">{formatIDR(total)}</span></div>
              <div className="mt-1 text-right text-[9px] text-[var(--ink-muted)]">Includes local freight estimates</div>
            </div>
            <div className="mt-3 rounded-lg bg-[var(--olive-soft)] p-3">
              <div className="flex items-center gap-2 text-[11px] font-bold text-[var(--olive-text)]">
                {poLocked ? <LockKeyhole size={14} /> : <ShieldCheck size={14} />}
                {poLocked ? "Locked for this demo session" : "No supplier order has been placed"}
              </div>
              <p className="mb-0 mt-1 text-[10px] leading-4 text-[var(--ink-secondary)]">
                This preview does not reserve stock or send a payment. The receipt is a local summary you can print.
              </p>
            </div>
            <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row">
              <button type="button" className="btn flex-1" onClick={() => window.print()}><FileText size={13} /> Print receipt</button>
              <Link href="/orders" className="btn btn-primary flex-1">Open orders <ArrowRight size={13} /></Link>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
