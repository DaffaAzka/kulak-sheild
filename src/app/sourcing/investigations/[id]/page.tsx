"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ReactFlow,
  Background,
  Controls,
  type Node,
  type Edge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { ArrowLeft, CircleAlert, MoveHorizontal } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/Sheet";

const initialNodes: Node[] = [
  {
    id: "amanah",
    position: { x: 40, y: 120 },
    data: { label: "CV Amanah Murah (Risk 94)" },
    style: {
      width: 176,
      minHeight: 68,
      background: "var(--berry-soft)",
      border: "2px solid var(--berry-fill)",
      borderRadius: "12px",
      padding: "10px 12px",
      fontWeight: 700,
      fontSize: "12px",
      color: "var(--ink-primary)",
    },
  },
  {
    id: "wa",
    position: { x: 280, y: 40 },
    data: { label: "WA 0895-xxxx-9912" },
    style: {
      width: 176,
      minHeight: 68,
      background: "var(--bg-surface)",
      border: "1px solid var(--border-strong)",
      borderRadius: "12px",
      padding: "10px 12px",
      fontSize: "12px",
      color: "var(--ink-primary)",
    },
  },
  {
    id: "bank",
    position: { x: 280, y: 200 },
    data: { label: "Rekening 7741-xxxx-02" },
    style: {
      width: 176,
      minHeight: 68,
      background: "var(--bg-surface)",
      border: "1px solid var(--border-strong)",
      borderRadius: "12px",
      padding: "10px 12px",
      fontSize: "12px",
      color: "var(--ink-primary)",
    },
  },
  {
    id: "ring",
    position: { x: 520, y: 120 },
    data: { label: "3 Flagged Accounts (2-Hop)" },
    style: {
      width: 176,
      minHeight: 68,
      background: "var(--berry-fill)",
      color: "var(--brand-check)",
      borderRadius: "12px",
      padding: "10px 12px",
      fontWeight: 700,
      fontSize: "12px",
    },
  },
];

const initialEdges: Edge[] = [
  { id: "e1", source: "amanah", target: "wa", animated: true, style: { stroke: "var(--berry-fill)", strokeWidth: 2, strokeDasharray: "6 4" } },
  { id: "e2", source: "amanah", target: "bank", animated: true, style: { stroke: "var(--berry-fill)", strokeWidth: 2, strokeDasharray: "6 4" } },
  { id: "e3", source: "wa", target: "ring", animated: true, style: { stroke: "var(--berry-fill)", strokeWidth: 2, strokeDasharray: "6 4" } },
  { id: "e4", source: "bank", target: "ring", animated: true, style: { stroke: "var(--berry-fill)", strokeWidth: 2, strokeDasharray: "6 4" } },
];

function InvestigationContent() {
  const params = useParams<{ id: string }>();
  const investigationId = params.id;
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [splitPct, setSplitPct] = useState(50);

  const knownInvestigations = new Set(["inv-001", "inv-amanah-01"]);
  if (!knownInvestigations.has(investigationId)) {
    return (
      <AppShell title="Investigation tidak ditemukan">
        <div className="mx-auto max-w-[520px] py-10">
          <Card className="p-6 text-center">
            <CircleAlert className="mx-auto h-8 w-8 text-[var(--amber-text)]" />
            <h1 className="mt-3 font-heading text-[20px] font-bold">Investigation tidak ditemukan</h1>
            <p className="mt-1 text-[13px] text-[var(--ink-muted)]">
              ID {investigationId} tidak tersedia dalam data demo.
            </p>
            <Link href="/sourcing" className="mt-4 inline-flex">
              <Button>Back to Sourcing</Button>
            </Link>
          </Card>
        </div>
      </AppShell>
    );
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1 && e.pointerType === "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = Math.max(5, Math.min(95, ((e.clientX - rect.left) / rect.width) * 100));
    setSplitPct(pct);
  };

  return (
    <AppShell title="Investigation: CV Amanah Murah">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/sourcing">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              Back to Sourcing
            </Button>
          </Link>
          <Badge variant="berry">Risk 94 · 2-Hop Ring</Badge>
        </div>

        <Tabs defaultValue="graph">
          <TabsList>
            <TabsTrigger value="graph">2-Hop Graph</TabsTrigger>
            <TabsTrigger value="xray">Nota X-Ray</TabsTrigger>
            <TabsTrigger value="trace">Trace</TabsTrigger>
          </TabsList>

          <TabsContent value="graph">
            <Card className="p-2 overflow-x-clip">
              <div className="pantry-grid h-[52dvh] min-h-[340px] max-h-[600px] w-full rounded-[12px] overflow-x-clip">
                <ReactFlow
                  nodes={initialNodes}
                  edges={initialEdges}
                  fitView
                  onNodeClick={(_, node) => setSelectedNode(String(node.data.label))}
                >
                  <Background gap={20} size={1} color="var(--border-strong)" />
                  <Controls />
                </ReactFlow>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="xray">
            <Card className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-heading text-[16px] font-semibold">
                    Original Nota Kontan vs. ELA Heatmap
                  </h3>
                  <p className="text-[12px] text-[var(--ink-muted)]">
                    Drag the handle to compare original receipt ink against compression artifacts.
                  </p>
                </div>
                <Badge variant="berry">Tamper Detected</Badge>
              </div>

              <div
                className="relative h-[300px] w-full overflow-x-clip rounded-[14px] border border-[var(--border-hairline)] select-none cursor-ew-resize"
                onPointerDown={handlePointerMove}
                onPointerMove={handlePointerMove}
              >
                {/* Original Nota Kontan */}
                <div className="absolute inset-0 bg-[var(--bg-surface)] p-6 font-mono text-[12px] text-[var(--ink-primary)] flex flex-col justify-between">
                  <div>
                    <p className="font-bold text-[13px]">NOTA KONTAN · CV AMANAH MURAH</p>
                    <p className="text-[var(--ink-muted)]">Jl. Gerilya No. 18, Purwokerto (Unverified)</p>
                    <div className="mt-4 border-t border-b border-dashed border-[var(--border-strong)] py-2 space-y-1">
                      <div className="flex justify-between">
                        <span>Beras SPHP 50 kg</span>
                        <span>Rp 580.000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>MINYAKITA 24 L</span>
                        <span>Rp 340.000</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between font-bold text-[13px]">
                    <span>TOTAL (DP_100)</span>
                    <span>Rp 920.000</span>
                  </div>
                </div>

                {/* ELA Heatmap Overlay */}
                <div
                  className="absolute inset-0 bg-[var(--brand-parcel)] p-6 font-mono text-[12px] text-[var(--berry-border)] flex flex-col justify-between"
                  style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
                >
                  <div>
                    <p className="font-bold text-[13px] text-[var(--berry-fill)]">
                      ELA HEATMAP · HIGH COMPRESSION DELTA
                    </p>
                    <p className="text-[var(--olive-border)]">
                      dHash: 9f4c2a11e8b03122 · Re-saved 4x
                    </p>
                    <div className="mt-4 border-t border-b border-dashed border-[var(--berry-border)] py-2 space-y-1">
                      <div className="flex justify-between">
                        <span>Beras SPHP 50 kg</span>
                        <span className="bg-[var(--berry-fill)]/30 px-1 rounded">EDITED PIXELS</span>
                      </div>
                      <div className="flex justify-between">
                        <span>MINYAKITA 24 L</span>
                        <span>OK</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between font-bold text-[13px] text-[var(--berry-fill)]">
                    <span>TOTAL REGION</span>
                    <span>ANOMALY 91%</span>
                  </div>
                </div>

                {/* Handle (36x36px touch-action: none) */}
                <div
                  className="absolute inset-y-0 w-0.5 bg-[var(--amber-cta)]"
                  style={{ left: `${splitPct}%` }}
                >
                  <div
                    style={{ touchAction: "none" }}
                    className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--amber-cta)] text-white shadow-[var(--shadow-float)]"
                  >
                    <MoveHorizontal className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="trace">
            <Card className="p-5 sm:p-6 space-y-3">
              <h3 className="font-heading text-[16px] font-semibold">Execution Trace</h3>
              <div className="space-y-2.5 border-l-2 border-[var(--berry-fill)] pl-4 font-mono text-[12px]">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-3">
                  <span>01. 2-Hop Syndicate Lookup (WA 0895-xxxx-9912)</span>
                  <span className="text-[var(--berry-text)]">MATCH (3 accounts)</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span>02. Nota Kontan ELA Scan (dHash 9f4c2a11e8b03122)</span>
                  <span className="text-[var(--berry-text)]">TAMPER 91%</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span>03. Payment Term Gate</span>
                  <span className="text-[var(--berry-text)]">DP_100 BLOCKED</span>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        <Sheet open={Boolean(selectedNode)} onOpenChange={(o) => !o && setSelectedNode(null)}>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Node Inspector</SheetTitle>
            </SheetHeader>
            <div className="mt-4 space-y-3 text-[14px]">
              <p className="font-semibold">{selectedNode}</p>
              <p className="text-[var(--ink-secondary)]">
                Connected within 2 hops to flagged Banyumas syndicate accounts. Quarantine recommended.
              </p>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </AppShell>
  );
}

export default function InvestigationPage() {
  return (
    <Suspense fallback={null}>
      <InvestigationContent />
    </Suspense>
  );
}
