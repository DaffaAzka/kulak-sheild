"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CircleAlert, RefreshCw, ShieldAlert } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table";
import { useStore } from "@/lib/store";

const probeSteps = [
  {
    step: 1,
    score: 46,
    prompt: "Confirm warehouse street in Purwokerto Timur",
    reply: "Near Pasar Wage, exact block sent after DP",
    delta: "Vague (+18)",
  },
  {
    step: 2,
    score: 64,
    prompt: "Request live video of Beras SPHP 50kg sacks",
    reply: "Camera broken, sending catalog photo",
    delta: "No proof (+18)",
  },
  {
    step: 3,
    score: 79,
    prompt: "Offer 100% COD at warung",
    reply: "Must transfer DP_100 to Rek 7741-xxxx-02 first",
    delta: "DP_100 (+15)",
  },
  {
    step: 4,
    score: 94,
    prompt: "Cross-check WA 0895-xxxx-9912 (Nonce KM-749)",
    reply: "Matched 2-hop syndicate ring",
    delta: "CRITICAL (94)",
  },
];

function ProbeContent() {
  const params = useParams<{ supplierId: string }>();
  const supplierId = params.supplierId;
  const { state } = useStore();
  const supplier = state.suppliers.find((s) => s.id === supplierId);
  const [stepIdx, setStepIdx] = useState(3);
  const [running, setRunning] = useState(false);
  if (!supplier) {
    return (
      <AppShell title="Supplier tidak ditemukan">
        <div className="mx-auto max-w-[520px] py-10">
          <Card className="p-6 text-center">
            <CircleAlert className="mx-auto h-8 w-8 text-[var(--amber-text)]" />
            <h1 className="mt-3 font-heading text-[20px] font-bold">Supplier probe tidak ditemukan</h1>
            <p className="mt-1 text-[13px] text-[var(--ink-muted)]">
              ID {supplierId} tidak ada dalam direktori pemasok demo.
            </p>
            <Link href="/sourcing" className="mt-4 inline-flex">
              <Button>Back to Sourcing</Button>
            </Link>
          </Card>
        </div>
      </AppShell>
    );
  }
  const currentScore = probeSteps[stepIdx].score;

  const replayProbe = () => {
    if (running) return;
    setRunning(true);
    setStepIdx(0);
    window.setTimeout(() => setStepIdx(1), 650);
    window.setTimeout(() => setStepIdx(2), 1300);
    window.setTimeout(() => setStepIdx(3), 1950);
    window.setTimeout(() => setRunning(false), 2100);
  };

  return (
    <AppShell title={`Probe: ${supplier.name}`}>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/sourcing">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              Back to Sourcing
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Badge variant="berry">Nonce KM-749</Badge>
            <Button size="sm" variant="secondary" onClick={replayProbe} disabled={running}>
              <RefreshCw className={`h-3.5 w-3.5 ${running ? "animate-spin" : ""}`} />
              {running ? "Running" : "Replay 3-Turn Probe"}
            </Button>
          </div>
        </div>

        <Card variant="callout" tone="amber" className="p-4 flex items-center gap-3">
          <ShieldAlert className="h-5 w-5 text-[var(--amber-text)] shrink-0" strokeWidth={1.75} />
          <p className="text-[13px] font-medium text-[var(--ink-primary)]">
            Isolated Sandbox Probe: your warung WhatsApp number stays masked and no transfer is triggered.
          </p>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left lg:col-span-8: 3-column structured table */}
          <div className="lg:col-span-8 min-w-0">
            <Card className="hidden md:block">
              <CardHeader>
                <CardTitle>Interrogation Log</CardTitle>
              </CardHeader>
              <CardContent className="p-0 sm:p-0 lg:p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[38%]">Challenge</TableHead>
                      <TableHead className="w-[44%]">Reply</TableHead>
                      <TableHead className="w-[18%] text-right">Flag &amp; Pts</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {probeSteps.slice(0, stepIdx + 1).map((row) => (
                      <TableRow key={row.step}>
                        <TableCell className="font-medium">{row.prompt}</TableCell>
                        <TableCell className="text-[var(--ink-secondary)]">{row.reply}</TableCell>
                        <TableCell className="text-right font-mono text-[12px] text-[var(--berry-text)]">
                          {row.delta}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Stacked cards on < 768px */}
            <div className="grid grid-cols-1 gap-3 md:hidden">
              {probeSteps.slice(0, stepIdx + 1).map((row) => (
                <Card key={row.step} className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-[var(--ink-muted)]">
                      TURN 0{row.step}
                    </span>
                    <Badge variant="berry">{row.delta}</Badge>
                  </div>
                  <p className="text-[13px] font-semibold">{row.prompt}</p>
                  <p className="text-[12px] text-[var(--ink-secondary)]">{row.reply}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Right lg:col-span-4: Contradiction Meter */}
          <Card className="lg:col-span-4 p-5 sm:p-6 space-y-4 h-fit">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-heading text-[16px] font-semibold">Contradiction Meter</h2>
              <Badge variant={currentScore >= 80 ? "berry" : "amber"}>
                <span className="font-mono">{currentScore}</span>
              </Badge>
            </div>
            <p className="font-mono text-[12px] text-[var(--ink-muted)]">
              46 &rarr; 64 &rarr; 79 &rarr; 94 CRITICAL
            </p>
            <Progress value={currentScore} variant={currentScore >= 80 ? "berry" : "amber"} />
            <div className="grid grid-cols-2 gap-2 pt-1">
              {probeSteps.map((s, idx) => (
                <Button
                  key={s.step}
                  size="sm"
                  variant={stepIdx === idx ? "primary" : "secondary"}
                  onClick={() => setStepIdx(idx)}
                >
                  Step {s.step} ({s.score})
                </Button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

export default function ProbePage() {
  return (
    <Suspense fallback={null}>
      <ProbeContent />
    </Suspense>
  );
}
