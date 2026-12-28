"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ReactFlow,
  Background,
  Controls,
  type Node,
  type Edge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { ArrowLeft, MoveHorizontal } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/Sheet";

const initialNodes: Node[] = [
  {
    id: "amanah",
    position: { x: 60, y: 120 },
    data: { label: "CV Amanah Murah (Risk 94)" },
    style: {
      background: "var(--berry-soft)",
      border: "2px solid var(--berry)",
      borderRadius: "14px",
      padding: "10px 14px",
      fontWeight: 700,
      color: "var(--ink-primary)",
    },
  },
  {
    id: "wa",
    position: { x: 300, y: 40 },
    data: { label: "WA 0895-xxxx-9912" },
    style: {
      background: "var(--bg-surface)",
      border: "1px solid var(--border-strong)",
      borderRadius: "14px",
      padding: "10px 14px",
    },
  },
  {
    id: "bank",
    position: { x: 300, y: 200 },
    data: { label: "Rekening 7741-xxxx-02" },
    style: {
      background: "var(--bg-surface)",
      border: "1px solid var(--border-strong)",
      borderRadius: "14px",
      padding: "10px 14px",
    },
  },
  {
    id: "ring",
    position: { x: 540, y: 120 },
    data: { label: "3 Flagged Accounts (2-Hop)" },
    style: {
      background: "var(--berry)",
      color: "#FFFFFF",
      borderRadius: "14px",
      padding: "10px 14px",
      fontWeight: 700,
    },
  },
];

const initialEdges: Edge[] = [
  { id: "e1", source: "amanah", target: "wa", animated: true, style: { stroke: "var(--berry)", strokeWidth: 2 } },
  { id: "e2", source: "amanah", target: "bank", animated: true, style: { stroke: "var(--berry)", strokeWidth: 2 } },
  { id: "e3", source: "wa", target: "ring", animated: true, style: { stroke: "var(--berry)", strokeWidth: 2 } },
  { id: "e4", source: "bank", target: "ring", animated: true, style: { stroke: "var(--berry)", strokeWidth: 2 } },
];

export default function InvestigationPage() {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [splitPct, setSplitPct] = useState(50);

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
              <ArrowLeft className="h-4 w-4" />
              Back to Sourcing
            </Button>
          </Link>
          <Badge variant="berry">Risk 94 · CRITICAL</Badge>
        </div>

        <Tabs defaultValue="graph">
          <TabsList>
            <TabsTrigger value="graph">2-Hop Syndicate Graph</TabsTrigger>
            <TabsTrigger value="xray">Nota &amp; Photo X-Ray</TabsTrigger>
            <TabsTrigger value="trace">Execution Trace</TabsTrigger>
          </TabsList>

          <TabsContent value="graph">
            <Card className="p-2 overflow-hidden">
              <div className="pantry-grid h-[52dvh] min-h-[340px] max-h-[600px] w-full rounded-[16px] overflow-hidden">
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
                  <h3 className="font-display text-base font-bold">
                    Original Nota Kontan vs. ELA Heatmap
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    Drag the handle to compare original receipt ink against compression artifacts.
                  </p>
                </div>
                <Badge variant="berry">Tamper Detected on Total</Badge>
              </div>

              <div
                className="relative h-[300px] w-full overflow-hidden rounded-[16px] border border-[var(--border-hairline)] select-none cursor-ew-resize"
                onPointerDown={handlePointerMove}
                onPointerMove={handlePointerMove}
              >
                {/* Original Nota Kontan */}
                <div className="absolute inset-0 bg-[#FFFDF8] p-6 font-mono-num text-xs text-[#232719] flex flex-col justify-between">
                  <div>
                    <p className="font-bold text-sm">NOTA KONTAN · CV AMANAH MURAH</p>
                    <p className="text-[#767A66]">Jl. Gerilya No. 18, Purwokerto (Unverified)</p>
                    <div className="mt-4 border-t border-b border-dashed border-[#D6C7AE] py-2 space-y-1">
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
                  <div className="flex justify-between font-bold text-sm">
                    <span>TOTAL (DP_100)</span>
                    <span>Rp 920.000</span>
                  </div>
                </div>

                {/* ELA Heatmap Overlay */}
                <div
                  className="absolute inset-0 bg-[#1D1520] p-6 font-mono-num text-xs text-[#F2BCCB] flex flex-col justify-between"
                  style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
                >
                  <div>
                    <p className="font-bold text-sm text-[#CC3A63]">ELA HEATMAP · HIGH COMPRESSION DELTA</p>
                    <p className="text-[#C8C3B6]">dHash: 9f4c2a11e8b03122 · Re-saved 4x</p>
                    <div className="mt-4 border-t border-b border-dashed border-[#632D3E] py-2 space-y-1">
                      <div className="flex justify-between">
                        <span>Beras SPHP 50 kg</span>
                        <span className="bg-[#CC3A63]/30 px-1 rounded">EDITED PIXELS</span>
                      </div>
                      <div className="flex justify-between">
                        <span>MINYAKITA 24 L</span>
                        <span>OK</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between font-bold text-sm text-[#CC3A63]">
                    <span>TOTAL REGION</span>
                    <span>ANOMALY 91%</span>
                  </div>
                </div>

                {/* Handle */}
                <div
                  className="absolute inset-y-0 w-0.5 bg-[var(--amber)]"
                  style={{ left: `${splitPct}%` }}
                >
                  <div
                    style={{ touchAction: "none" }}
                    className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--amber)] text-white shadow-[var(--shadow-luma)]"
                  >
                    <MoveHorizontal className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="trace">
            <Card className="p-5 sm:p-6 space-y-3">
              <h3 className="font-display text-base font-bold">Execution Trace</h3>
              <div className="divide-y divide-[var(--border-row)] text-xs font-mono-num">
                <div className="py-2.5 flex justify-between">
                  <span>01. GraphHopper 2-Hop Lookup</span>
                  <span className="text-[var(--berry-text)]">MATCH (3 accounts)</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span>02. Nota Kontan ELA Scan</span>
                  <span className="text-[var(--berry-text)]">TAMPER 91%</span>
                </div>
                <div className="py-2.5 flex justify-between">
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
            <div className="mt-4 space-y-3 text-sm">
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
