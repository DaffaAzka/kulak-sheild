"use client";

import React, { useState } from "react";
import Link from "next/link";
import { UploadCloud, ShieldAlert, Play, ArrowRight } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { Slider } from "@/components/ui/Slider";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table";
import { useStore } from "@/lib/store";
import { formatIDR } from "@/lib/format";

const presets = [
  { id: "morning", label: "Morning Sembako", budget: 1200000, items: "Beras SPHP 20kg, MINYAKITA 10L, Gula 6kg" },
  { id: "weekend", label: "Weekend Rush", budget: 2100000, items: "Beras SPHP 40kg, Telur 15kg, MINYAKITA 18L" },
  { id: "chili", label: "Cabai & Bawang", budget: 850000, items: "Cabai Rawit 5kg, Bawang Merah 8kg" },
];

export default function SourcingPage() {
  const { state } = useStore();
  const [selectedPreset, setSelectedPreset] = useState("morning");
  const [budget, setBudget] = useState([1200000]);
  const [codOnly, setCodOnly] = useState(true);
  const [running, setRunning] = useState(false);

  const applyPreset = (id: string) => {
    setSelectedPreset(id);
    const found = presets.find((p) => p.id === id);
    if (found) setBudget([found.budget]);
  };

  return (
    <AppShell title="Sourcing & Fraud">
      <div className="space-y-5">
        {/* Mandate Builder */}
        <Card className="p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold">Sourcing Mandate Builder</h2>
              <p className="text-sm text-[var(--ink-secondary)]">
                Select a basket preset, set your budget cap, and screen Banyumas offers.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {presets.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => applyPreset(p.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    selectedPreset === p.id
                      ? "bg-[var(--ink-primary)] text-[var(--bg-surface)]"
                      : "bg-[var(--bg-bento)] text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)]"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-[var(--ink-secondary)]">Budget Cap</span>
                <span className="font-mono-num text-base font-bold">{formatIDR(budget[0])}</span>
              </div>
              <Slider value={budget} onValueChange={setBudget} min={500000} max={3000000} step={50000} />
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setCodOnly((v) => !v)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    codOnly
                      ? "border-[var(--olive-border)] bg-[var(--olive-soft)] text-[var(--olive-text)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]"
                  }`}
                >
                  {codOnly ? "COD Preferred: ON" : "COD Preferred: OFF"}
                </button>
                <span className="text-xs text-[var(--ink-muted)]">
                  {presets.find((p) => p.id === selectedPreset)?.items}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[16px] border border-dashed border-[var(--border-strong)] bg-[var(--bg-bento)] p-4 text-center space-y-1.5">
                <UploadCloud className="h-5 w-5 mx-auto text-[var(--ink-muted)]" />
                <p className="text-xs font-semibold text-[var(--ink-primary)]">
                  Drop Nota Kontan or WA Screenshot
                </p>
                <p className="text-[11px] text-[var(--ink-muted)]">
                  Optional evidence for ELA heatmap &amp; 2-hop phone check
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border-hairline)]">
            <Button onClick={() => setRunning((r) => !r)}>
              <Play className="h-4 w-4" />
              {running ? "Screening Complete (Demo)" : "Run Anti-Fraud & Split Engine"}
            </Button>
            <Link href="/recommendations">
              <Button variant="secondary">
                View Split Recommendations
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </Card>

        {/* 3 Engine Progress Meters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-4 space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span>2-Hop Syndicate Graph</span>
              <span className="font-mono-num">100%</span>
            </div>
            <Progress value={100} variant="berry" />
          </Card>
          <Card className="p-4 space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span>Nota &amp; Photo X-Ray</span>
              <span className="font-mono-num">100%</span>
            </div>
            <Progress value={100} variant="indigo" />
          </Card>
          <Card className="p-4 space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span>HET/HAP Price Benchmark</span>
              <span className="font-mono-num">100%</span>
            </div>
            <Progress value={100} variant="olive" />
          </Card>
        </div>

        {/* Berry Trap Summary Strip */}
        <Card className="p-4 bg-[var(--berry-soft)] border-[var(--berry-border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <ShieldAlert className="h-5 w-5 text-[var(--berry-text)] shrink-0" />
            <div>
              <p className="text-sm font-bold text-[var(--ink-primary)]">
                1 Trap Blocked: CV Amanah Murah (Risk 94)
              </p>
              <p className="text-xs text-[var(--berry-text)]">
                DP_100 term + 2-hop shared WhatsApp number + edited Nota Kontan ELA
              </p>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <Link href="/sourcing/investigations/inv-amanah-01">
              <Button variant="berry" size="sm">
                Inspect 2-Hop &amp; X-Ray
              </Button>
            </Link>
            <Link href="/sourcing/probe/sup-amanah">
              <Button variant="outline" size="sm">
                Open Probe
              </Button>
            </Link>
          </div>
        </Card>

        {/* Offer Scoreboard: Desktop Table */}
        <Card className="hidden md:block">
          <CardHeader>
            <CardTitle>Supplier Offer Scoreboard</CardTitle>
            <CardDescription>Screened Banyumas distributors for this mandate</CardDescription>
          </CardHeader>
          <CardContent className="p-0 sm:p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Area</TableHead>
                  <TableHead>Terms</TableHead>
                  <TableHead>Risk</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {state.suppliers.map((sup) => (
                  <TableRow key={sup.id}>
                    <TableCell className="font-semibold">{sup.name}</TableCell>
                    <TableCell className="text-[var(--ink-secondary)]">{sup.area}</TableCell>
                    <TableCell className="font-mono-num text-xs">{sup.terms}</TableCell>
                    <TableCell className="font-mono-num">{sup.risk}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          sup.status === "GREEN"
                            ? "olive"
                            : sup.status === "CRITICAL"
                            ? "berry"
                            : "amber"
                        }
                      >
                        {sup.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Link href={`/sourcing/probe/${sup.id}`}>
                        <Button size="sm" variant="secondary">
                          Probe
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Mobile Cards */}
        <div className="grid grid-cols-1 gap-3 md:hidden">
          {state.suppliers.map((sup) => (
            <Card key={sup.id} className="p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-display text-base font-bold">{sup.name}</p>
                  <p className="text-xs text-[var(--ink-muted)]">{sup.area} · {sup.terms}</p>
                </div>
                <Badge
                  variant={
                    sup.status === "GREEN"
                      ? "olive"
                      : sup.status === "CRITICAL"
                      ? "berry"
                      : "amber"
                  }
                >
                  {sup.status}
                </Badge>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="font-mono-num text-xs text-[var(--ink-secondary)]">
                  Risk Score: {sup.risk}
                </span>
                <Link href={`/sourcing/probe/${sup.id}`}>
                  <Button size="sm" variant="secondary">
                    Probe Vendor
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
