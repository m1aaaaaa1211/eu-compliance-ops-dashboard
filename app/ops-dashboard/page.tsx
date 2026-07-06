"use client";

import { useMemo, useState } from "react";
import { RefreshCcw } from "lucide-react";
import { TaskBoard } from "@/components/TaskBoard";
import { Badge, Card, PageHeader, Section } from "@/components/Ui";
import { complianceDisclaimer } from "@/components/Disclaimer";
import { mockCases } from "@/lib/mockData";
import { getStoredIntake, runComplianceTriage } from "@/lib/rules";

export default function OpsDashboardPage() {
  const [version, setVersion] = useState(0);
  const intake = useMemo(() => getStoredIntake(), [version]);
  const generated = useMemo(() => runComplianceTriage(intake).opsTasks.map((task) => ({ ...task, caseName: intake.sellerName })), [intake]);
  const tasks = [...generated, ...mockCases];
  const highRisk = tasks.filter((task) => task.risk === "High").length;
  const blocked = tasks.filter((task) => task.status === "Blocked").length;
  const waiting = tasks.filter((task) => task.status === "Waiting seller").length;

  return (
    <div>
      <PageHeader eyebrow="Operations dashboard" title="Case progress and delivery coordination" description="A portfolio-style view of owners, deadlines, status, and risk across active EU compliance service workstreams." />
      <Section title="Delivery pulse">
        <div className="mb-5 grid gap-4 md:grid-cols-4">
          <Card><p className="text-sm text-slate-500">Total tasks</p><p className="mt-2 text-3xl font-semibold text-ink">{tasks.length}</p></Card>
          <Card><p className="text-sm text-slate-500">High risk</p><p className="mt-2 text-3xl font-semibold text-risk-high">{highRisk}</p></Card>
          <Card><p className="text-sm text-slate-500">Waiting seller</p><p className="mt-2 text-3xl font-semibold text-accent">{waiting}</p></Card>
          <Card><p className="text-sm text-slate-500">Blocked</p><p className="mt-2 text-3xl font-semibold text-risk-high">{blocked}</p></Card>
        </div>
        <Card className="mb-6 flex flex-wrap items-center justify-between gap-4"><div><Badge tone="amber">{complianceDisclaimer}</Badge><p className="mt-3 text-sm text-slate-600">Refresh after saving a new seller intake to pull generated tasks into the board.</p></div><button type="button" onClick={() => setVersion((value) => value + 1)} className="inline-flex items-center gap-2 rounded border border-line bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"><RefreshCcw className="h-4 w-4" aria-hidden="true" />Refresh board</button></Card>
        <TaskBoard tasks={tasks} />
      </Section>
    </div>
  );
}
