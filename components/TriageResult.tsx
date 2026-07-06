"use client";

import { useMemo, useState } from "react";
import { RefreshCcw } from "lucide-react";
import { complianceDisclaimer } from "@/components/Disclaimer";
import { Badge, Card } from "@/components/Ui";
import { getStoredIntake, runComplianceTriage } from "@/lib/rules";
import { TaskBoard } from "@/components/TaskBoard";

function riskTone(risk: string) {
  if (risk === "High") return "red";
  if (risk === "Medium") return "amber";
  return "green";
}

export function TriageResultPanel() {
  const [version, setVersion] = useState(0);
  const intake = useMemo(() => getStoredIntake(), [version]);
  const result = useMemo(() => runComplianceTriage(intake), [intake]);

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Current seller</p>
            <h2 className="mt-1 text-2xl font-semibold text-ink">{intake.sellerName}</h2>
            <p className="mt-2 text-sm text-slate-600">{intake.marketplace} | {intake.fulfillmentModel} | {intake.targetMarkets.join(", ")}</p>
          </div>
          <div className="flex items-center gap-3"><Badge tone={riskTone(result.riskLevel)}>{result.riskLevel} risk</Badge><button type="button" onClick={() => setVersion((value) => value + 1)} className="inline-flex items-center gap-2 rounded border border-line bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"><RefreshCcw className="h-4 w-4" aria-hidden="true" />Refresh</button></div>
        </div>
        <p className="mt-4 rounded border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">{complianceDisclaimer}</p>
      </Card>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card><h3 className="font-semibold text-ink">Review areas</h3><ul className="mt-3 space-y-2 text-sm text-slate-700">{result.reviewAreas.map((item) => <li key={item}>{item}</li>)}</ul></Card>
        <Card><h3 className="font-semibold text-ink">Required documents</h3><ul className="mt-3 space-y-2 text-sm text-slate-700">{result.requiredDocuments.map((item) => <li key={item}>{item}</li>)}</ul></Card>
        <Card><h3 className="font-semibold text-ink">Next steps</h3><ul className="mt-3 space-y-2 text-sm text-slate-700">{result.nextSteps.map((item) => <li key={item}>{item}</li>)}</ul></Card>
      </div>

      <TaskBoard tasks={result.opsTasks.map((task) => ({ ...task, caseName: intake.sellerName }))} title="Generated ops tasks" />
    </div>
  );
}
