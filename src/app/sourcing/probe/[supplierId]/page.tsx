"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ShieldAlert } from "lucide-react";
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
    delta: "Vague location (+18)",
  },
  {
    step: 2,
    score: 64,
    prompt: "Request live video of Beras SPHP 50kg sacks",
    reply: "Camera broken, sending catalog photo",
    delta: "Refused live proof (+15)",
  },
  {
    step: 3,
    score: 79,
    prompt: "Offer 100% COD at warung",
    reply: "Must transfer DP_100 to Rek 7741-xxxx-02 first",
    delta: "DP_100 + flagged rek (+15)",
  },
  {
    step: 4,
    score: 94,
    prompt: "Cross-check WA 0895-xxxx-9912",
    reply: "Matched 2-hop syndicate ring",
    delta: "CRITICAL (94)",
  },
];

function ProbeContent() {
  const params = useParams<{ supplierId: string }>();
  const supplierId = params.supplierId;
  const { state } = useStore();
  const supplier = state.suppliers.find((s) => s.id === supplierId) ?? state.suppliers[3];
  const [stepIdx, setStepIdx] = useState(3);
  const currentScore = probeSteps[stepIdx].score;

  return (
    <AppShell title={`Probe: ${supplier.name}`}>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/sourcing">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" />
              Back to Sourcing
            </Button>
          </Link>
          <Badge variant="berry">ISOLATED SANDBOX · NO LIVE TRANSFER</Badge>
        </div>

        {/* Stepped Contradiction Meter */}
        <Card className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold">Contradiction Meter</h2>
              <p className="text-xs text-[var(--ink-secondary)]">
                Stepped probe escalation: 46 &rarr; 64 &rarr; 79 &rarr; 94 CRITICAL
              </p>
            </div>
            <Badge variant={currentScore >= 80 ? "berry" : "amber"}>
              Score {currentScore} {currentScore >= 90 ? "CRITICAL" : ""}
            </Badge>
          </div>

          <Progress value={currentScore} variant={currentScore >= 80 ? "berry" : "amber"} />

          <div className="flex flex-wrap gap-2">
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

        {/* 3-column tabular interrogation log (Desktop) */}
        <Card className="hidden md:block">
          <CardHeader>
            <CardTitle>Interrogation Log</CardTitle>
          </CardHeader>
          <CardContent className="p-0 sm:p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Probe Question</TableHead>
                  <TableHead>Vendor Response</TableHead>
                  <TableHead className="text-right">Signal</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {probeSteps.slice(0, stepIdx + 1).map((row) => (
                  <TableRow key={row.step}>
                    <TableCell className="font-medium">{row.prompt}</TableCell>
                    <TableCell className="text-[var(--ink-secondary)]">{row.reply}</TableCell>
                    <TableCell className="text-right font-mono-num text-xs text-[var(--berry-text)]">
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
                <span className="font-mono-num text-xs font-semibold text-[var(--ink-muted)]">
                  STEP {row.step}
                </span>
                <Badge variant="berry">{row.delta}</Badge>
              </div>
              <p className="text-sm font-semibold">{row.prompt}</p>
              <p className="text-xs text-[var(--ink-secondary)]">{row.reply}</p>
            </Card>
          ))}
        </div>

        <Card className="p-4 bg-[var(--berry-soft)] border-[var(--berry-border)] flex items-center gap-3">
          <ShieldAlert className="h-5 w-5 text-[var(--berry-text)] shrink-0" />
          <p className="text-xs text-[var(--berry-text)] font-medium">
            Probe sandbox keeps your warung WhatsApp number private. Quarantine {supplier.name} in Watchlist.
          </p>
        </Card>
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
