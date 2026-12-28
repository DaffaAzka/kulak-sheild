"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BadgeAlert,
  FileSearch,
  Fingerprint,
  Image as ImageIcon,
  Landmark,
  Network,
  ScanLine,
  ShieldAlert,
  Smartphone,
  ZoomIn,
} from "lucide-react";
import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useEdgesState,
  useNodesState,
  type Edge,
  type Node,
} from "@xyflow/react";
import "@xyflow/react/style.css";

type GraphNodeData = {
  label: string;
  kind: string;
  summary: string;
  icon: "seller" | "phone" | "photo" | "bank" | "complaint";
};

const nodeStyles = {
  supplier: { borderColor: "var(--berry-border)", color: "var(--danger-ink)" },
  linked: { borderColor: "var(--border-hairline)", color: "var(--ink-primary)" },
  flagged: { borderColor: "var(--amber-border)", color: "var(--amber-ink)" },
};

const initialNodes: Node<GraphNodeData>[] = [
  {
    id: "seller",
    position: { x: 50, y: 172 },
    data: { label: "CV Amanah Murah", kind: "SUPPLIER", summary: "Fresh account · full DP only", icon: "seller" },
    style: { width: 190, border: `1px solid ${nodeStyles.supplier.borderColor}`, borderRadius: 14, padding: 14, background: "var(--bg-surface)", color: nodeStyles.supplier.color, fontSize: 12, fontWeight: 700, boxShadow: "0 6px 20px rgba(204,58,99,.08)" },
  },
  {
    id: "phone",
    position: { x: 336, y: 35 },
    data: { label: "0895-••••-9912", kind: "PHONE / WA", summary: "Matched to 2 fresh seller accounts", icon: "phone" },
    style: { width: 190, border: `1px solid ${nodeStyles.linked.borderColor}`, borderRadius: 14, padding: 14, background: "var(--bg-surface)", color: "var(--ink-primary)", fontSize: 12, fontWeight: 700 },
  },
  {
    id: "photo",
    position: { x: 336, y: 172 },
    data: { label: "Image hash match", kind: "NOTA PHOTO", summary: "dHash a91f0c4e · 4/64 distance", icon: "photo" },
    style: { width: 190, border: `1px solid ${nodeStyles.supplier.borderColor}`, borderRadius: 14, padding: 14, background: "var(--bg-surface)", color: "var(--danger-ink)", fontSize: 12, fontWeight: 700 },
  },
  {
    id: "bank",
    position: { x: 336, y: 309 },
    data: { label: "BCA ···· 8841", kind: "BANK ACCOUNT", summary: "Account holder differs from nota", icon: "bank" },
    style: { width: 190, border: `1px solid ${nodeStyles.flagged.borderColor}`, borderRadius: 14, padding: 14, background: "var(--bg-surface)", color: "var(--amber-ink)", fontSize: 12, fontWeight: 700 },
  },
  {
    id: "complaint",
    position: { x: 626, y: 172 },
    data: { label: "Complaint #CMP-0412", kind: "BUYER REPORT", summary: "Deposit collected · goods not dispatched", icon: "complaint" },
    style: { width: 202, border: `1px solid ${nodeStyles.supplier.borderColor}`, borderRadius: 14, padding: 14, background: "var(--bg-surface)", color: "var(--danger-ink)", fontSize: 12, fontWeight: 700 },
  },
];

const initialEdges: Edge[] = [
  { id: "seller-phone", source: "seller", target: "phone", label: "same contact", type: "smoothstep", animated: true, style: { stroke: "var(--danger-dot)", strokeWidth: 2 }, labelStyle: { fill: "var(--ink-muted)", fontSize: 10 } },
  { id: "seller-photo", source: "seller", target: "photo", label: "reused image", type: "smoothstep", animated: true, style: { stroke: "var(--danger-dot)", strokeWidth: 2 }, labelStyle: { fill: "var(--ink-muted)", fontSize: 10 } },
  { id: "seller-bank", source: "seller", target: "bank", label: "payment destination", type: "smoothstep", style: { stroke: "var(--amber-dot)", strokeWidth: 2 }, labelStyle: { fill: "var(--ink-muted)", fontSize: 10 } },
  { id: "photo-complaint", source: "photo", target: "complaint", label: "evidence overlap", type: "smoothstep", animated: true, style: { stroke: "var(--danger-dot)", strokeWidth: 2 }, labelStyle: { fill: "var(--ink-muted)", fontSize: 10 } },
];

const reasons = [
  ["FULL_DP_ONLY", "Asks for full transfer before dispatch"],
  ["REUSED_NOTA_PHOTO", "Same photo appears in another complaint"],
  ["BANK_HOLDER_MISMATCH", "Invoice and account holder do not match"],
] as const;

function NodeIcon({ icon }: { icon: GraphNodeData["icon"] }) {
  const iconProps = { size: 14, className: "shrink-0" };
  if (icon === "phone") return <Smartphone {...iconProps} />;
  if (icon === "photo") return <ImageIcon {...iconProps} />;
  if (icon === "bank") return <Landmark {...iconProps} />;
  if (icon === "complaint") return <BadgeAlert {...iconProps} />;
  return <Network {...iconProps} />;
}

function FlowWorkspace() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges] = useEdgesState(initialEdges);
  const [selectedId, setSelectedId] = useState("seller");
  const [ringOnly, setRingOnly] = useState(false);
  const selected = nodes.find((node) => node.id === selectedId) ?? nodes[0];
  const visibleNodes = ringOnly ? nodes.filter((node) => node.id !== "bank") : nodes;
  const visibleEdges = ringOnly ? edges.filter((edge) => edge.id !== "seller-bank") : edges;

  return (
    <div className="grid min-h-[560px] grid-cols-1 lg:grid-cols-[minmax(0,1fr)_260px]">
      <div className="relative h-[420px] min-w-0 border-b border-[var(--border-hairline)] lg:h-[560px] lg:border-b-0 lg:border-r">
        <div className="absolute left-3 top-3 z-10 flex gap-2">
          <span className="badge badge-danger"><Network size={12} /> 2-hop signal ring</span>
          <span className="hidden rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-1 text-[10px] text-[var(--ink-muted)] sm:inline-flex">
            Drag nodes · scroll to zoom
          </span>
        </div>
        <ReactFlow
          nodes={visibleNodes}
          edges={visibleEdges}
          onNodesChange={onNodesChange}
          onNodeClick={(_event, node) => setSelectedId(node.id)}
          fitView
          fitViewOptions={{ padding: 0.24 }}
          minZoom={0.3}
          maxZoom={1.6}
          proOptions={{ hideAttribution: true }}
          defaultEdgeOptions={{ type: "smoothstep" }}
        >
          <Background color="var(--border-hairline)" gap={20} size={1} />
          <Controls position="bottom-left" />
          <MiniMap
            position="bottom-right"
            pannable
            zoomable
            nodeColor={(node) => node.id === "seller" || node.id === "photo" || node.id === "complaint" ? "var(--danger-dot)" : "var(--olive)"}
            maskColor="rgba(255, 247, 235, 0.7)"
          />
        </ReactFlow>
        <button
          type="button"
          className="btn absolute bottom-3 right-3 z-10 min-h-8 px-2.5 text-[11px]"
          onClick={() => setRingOnly((value) => !value)}
        >
          <ZoomIn size={13} /> {ringOnly ? "Show all links" : "Ring only"}
        </button>
      </div>

      <aside className="flex flex-col p-4">
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
          <Fingerprint size={14} /> Selected signal
        </div>
        <div className="mt-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
          <div className="flex items-center gap-2 text-[var(--danger-ink)]">
            <NodeIcon icon={selected.data.icon} />
            <span className="mono text-[9px] font-bold tracking-[0.08em]">{selected.data.kind}</span>
          </div>
          <div className="mt-2 text-[14px] font-bold">{selected.data.label}</div>
          <div className="mt-1 text-[11px] leading-5 text-[var(--ink-muted)]">{selected.data.summary}</div>
        </div>
        <div className="mt-4 text-[11px] font-bold">Risk reasons</div>
        <div className="mt-2 space-y-2">
          {reasons.map(([code, description]) => (
            <div key={code} className="rounded-lg border border-[var(--border-hairline)] p-2.5">
              <span className="badge badge-danger mono text-[9px]">{code}</span>
              <p className="mb-0 mt-1.5 text-[10px] leading-4 text-[var(--ink-secondary)]">{description}</p>
            </div>
          ))}
        </div>
        <div className="mt-auto pt-4">
          <Link href="/watchlist" className="btn w-full">
            Open watchlist <ArrowRight size={13} />
          </Link>
        </div>
      </aside>
    </div>
  );
}

export default function InvestigationPage() {
  const { id } = useParams<{ id: string }>();
  const [tab, setTab] = useState<"graph" | "nota" | "trace">("graph");
  const [ela, setEla] = useState(52);
  const caseNumber = id?.toLowerCase() === "inv-001" ? "INV-2026-0412" : id?.toUpperCase() ?? "INV-2026-0412";

  return (
    <main className="space-y-4">
      <Link href="/sourcing" className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--ink-muted)] no-underline hover:text-[var(--ink-primary)]">
        <ArrowLeft size={13} /> Back to sourcing
      </Link>
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--danger-ink)]">
            <ShieldAlert size={14} /> Evidence review · {caseNumber}
          </div>
          <h1 className="m-0 text-[23px] font-bold tracking-[-0.04em]">CV Amanah Murah</h1>
          <p className="mb-0 mt-1 text-[12px] text-[var(--ink-muted)]">A deposit request linked to a reused nota image and an unresolved buyer complaint.</p>
        </div>
        <span className="badge badge-danger"><AlertTriangle size={12} /> 94 · High risk</span>
      </header>

      <section className="luma-hero-card flex flex-col justify-between gap-3 p-3 sm:flex-row sm:items-center sm:p-4">
        <div className="flex items-start gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--danger-bg)] text-[var(--danger-ink)]">
            <FileSearch size={18} />
          </div>
          <div>
            <div className="text-[12px] font-bold">Hold payment while evidence is reviewed</div>
            <div className="mt-1 max-w-2xl text-[11px] leading-5 text-[var(--ink-secondary)]">
              This is a local demo case. The graph connects a shared contact, an image hash match, bank details, and a buyer report.
            </div>
          </div>
        </div>
        <Link className="btn btn-danger shrink-0" href="/watchlist">View watchlist <ArrowRight size={13} /></Link>
      </section>

      <nav className="flex flex-wrap gap-2" aria-label="Investigation views">
        {[
          ["graph", "Link graph", Network],
          ["nota", "Nota & ELA", ScanLine],
          ["trace", "Audit timeline", FileSearch],
        ].map(([value, label, Icon]) => (
          <button
            key={value as string}
            type="button"
            onClick={() => setTab(value as typeof tab)}
            className={`btn ${tab === value ? "btn-primary" : ""}`}
            aria-pressed={tab === value}
          >
            <Icon size={14} /> {label as string}
          </button>
        ))}
      </nav>

      {tab === "graph" && (
        <section className="luma-panel overflow-hidden" aria-label="Interactive supplier link graph">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] px-4 py-3">
            <div>
              <h2 className="m-0 text-[13px] font-bold">Connections found in this case</h2>
              <p className="mb-0 mt-0.5 text-[10px] text-[var(--ink-muted)]">Select a node to inspect the local evidence summary.</p>
            </div>
            <span className="badge badge-amber">4 linked entities · 1 complaint</span>
          </div>
          <ReactFlowProvider>
            <FlowWorkspace />
          </ReactFlowProvider>
        </section>
      )}

      {tab === "nota" && (
        <section className="grid gap-3 xl:grid-cols-[minmax(0,1.3fr)_minmax(280px,.7fr)]">
          <div className="luma-panel p-3 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="m-0 text-[13px] font-bold">Nota evidence · upload KS-0412-02</h2>
                <p className="mb-0 mt-0.5 text-[10px] text-[var(--ink-muted)]">Pixel error preview is simulated for this case.</p>
              </div>
              <span className="badge badge-danger"><ImageIcon size={12} /> Similar image found</span>
            </div>
            <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_220px]">
              <div className="grid min-h-[430px] place-items-center overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4">
                <article className="relative w-full max-w-[370px] bg-[#fffdf7] p-5 text-[#332d20] shadow-[0_12px_35px_rgba(46,40,25,.13)] sm:p-7">
                  <div className="flex items-start justify-between border-b border-dashed border-[#c6bda9] pb-3">
                    <div>
                      <div className="text-[13px] font-black tracking-[0.12em]">NOTA PENJUALAN</div>
                      <div className="mt-1 text-[9px]">CV AMANAH MURAH · BANYUMAS</div>
                    </div>
                    <div className="rounded-full border border-[#a83b4f] px-2 py-1 text-[8px] font-bold text-[#a83b4f]">LUNAS</div>
                  </div>
                  <div className="mt-3 flex justify-between text-[9px]"><span>No. AM-2026-118</span><span>27 Des 2026</span></div>
                  <div className="mt-4 grid grid-cols-[1fr_auto] gap-y-2 border-b border-[#ded6c7] pb-3 text-[10px]">
                    <span>Minyakita · 24 liter</span><span>Rp 292.800</span>
                    <span>Ongkos kirim</span><span>Rp 20.000</span>
                    <span>DP 100% sebelum kirim</span><span>Rp 312.800</span>
                  </div>
                  <div className="mt-3 flex justify-between text-[10px] font-bold"><span>TOTAL</span><span>Rp 312.800</span></div>
                  <div className="mt-5 rounded-md border border-[#e5dccc] bg-[#faf6ed] p-2 text-[9px] leading-4">
                    Transfer ke BCA ···· 8841<br />a.n. Budi Santoso
                  </div>
                  <div
                    className="pointer-events-none absolute inset-0 mix-blend-multiply transition-opacity"
                    style={{
                      opacity: ela / 240,
                      backgroundImage: "radial-gradient(ellipse at 28% 40%, rgba(194,57,94,.48), transparent 27%), radial-gradient(ellipse at 76% 70%, rgba(220,143,28,.4), transparent 22%), repeating-linear-gradient(115deg, transparent 0 13px, rgba(183,53,78,.08) 14px 16px)",
                    }}
                  />
                  <div className="absolute bottom-2 right-3 rounded bg-[#232719]/85 px-2 py-1 text-[8px] font-bold text-white">ELA {ela}%</div>
                </article>
              </div>
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
                <div className="flex items-center gap-2 text-[12px] font-bold"><ScanLine size={15} /> Error-level analysis</div>
                <p className="mb-0 mt-1 text-[10px] leading-4 text-[var(--ink-muted)]">Adjust the overlay to inspect inconsistent compression around text and payment details.</p>
                <label className="mt-5 block text-[10px] font-bold">
                  Overlay intensity <span className="mono float-right">{ela}%</span>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={ela}
                    onChange={(event) => setEla(Number(event.target.value))}
                    className="mt-3 w-full accent-[var(--berry)]"
                    aria-label="ELA overlay intensity"
                  />
                </label>
                <div className="mt-4 space-y-2">
                  {[
                    ["EXIF metadata", "Editor field removed"],
                    ["Image hash", "a91f0c4e · 4/64 match"],
                    ["Compression", "Mismatch near total amount"],
                    ["Bank name", "Holder differs from supplier"],
                  ].map(([label, value]) => (
                    <div key={label} className="border-t border-[var(--border-hairline)] pt-2">
                      <div className="text-[9px] text-[var(--ink-muted)]">{label}</div>
                      <div className="mono mt-0.5 text-[10px]">{value}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-lg bg-[var(--danger-bg)] p-2.5 text-[10px] leading-4 text-[var(--danger-ink)]">
                  <b>Review recommended.</b> Image similarities are signals, not proof on their own.
                </div>
              </div>
            </div>
          </div>
          <aside className="luma-panel p-4">
            <h2 className="m-0 text-[13px] font-bold">Evidence notes</h2>
            <p className="mb-0 mt-1 text-[11px] leading-5 text-[var(--ink-secondary)]">Keep money in your account until the seller identity and invoice details agree.</p>
            <div className="mt-4 space-y-2">
              {reasons.map(([code, description]) => (
                <div key={code} className="rounded-lg border border-[var(--border-hairline)] p-3">
                  <div className="mono text-[9px] font-bold text-[var(--danger-ink)]">{code}</div>
                  <div className="mt-1 text-[10px] leading-4 text-[var(--ink-muted)]">{description}</div>
                </div>
              ))}
            </div>
            <Link href="/watchlist" className="btn btn-primary mt-4 w-full">Review local watchlist <ArrowRight size={13} /></Link>
          </aside>
        </section>
      )}

      {tab === "trace" && (
        <section className="luma-panel p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="m-0 text-[14px] font-bold">Local audit timeline</h2>
              <p className="mb-0 mt-1 text-[11px] text-[var(--ink-muted)]">A mock trace of checks already attached to this case.</p>
            </div>
            <span className="badge badge-safe">3 checks complete</span>
          </div>
          <div className="mt-5 space-y-3">
            {[
              { time: "09:42:08", label: "Seller offer received", text: "24 L Minyakita · Rp 12.200/L · full prepayment requested", icon: FileSearch, color: "var(--amber-ink)" },
              { time: "09:42:09", label: "Supplier graph checked", text: "Phone number intersects with two recent unverified listings", icon: Network, color: "var(--indigo)" },
              { time: "09:42:10", label: "Evidence image compared", text: "Nota image has a close hash match in complaint CMP-0412", icon: ImageIcon, color: "var(--danger-ink)" },
              { time: "09:42:11", label: "Payment destination reviewed", text: "Account holder does not match the invoice business name", icon: Landmark, color: "var(--danger-ink)" },
            ].map(({ time, label, text, icon: Icon, color }, index) => (
              <div key={time} className="grid grid-cols-[72px_20px_1fr] gap-3">
                <span className="mono pt-1 text-[10px] text-[var(--ink-muted)]">{time}</span>
                <div className="relative flex justify-center">
                  {index < 3 && <span className="absolute top-4 h-full w-px bg-[var(--border-hairline)]" />}
                  <span className="z-10 grid h-5 w-5 place-items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]"><Icon size={11} style={{ color }} /></span>
                </div>
                <div className="pb-3">
                  <div className="text-[12px] font-bold">{label}</div>
                  <div className="mt-1 text-[11px] leading-5 text-[var(--ink-secondary)]">{text}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-1 flex items-center gap-2 rounded-xl bg-[var(--amber-bg)] p-3 text-[11px] leading-5 text-[var(--amber-ink)]">
            <AlertTriangle size={15} className="shrink-0" /> Synthetic trace only. No messages were sent and no supplier data was queried.
          </div>
        </section>
      )}
    </main>
  );
}
