import clsx from "clsx";
import { CalendarDays, UserRound } from "lucide-react";
import { Badge, Card } from "@/components/Ui";
import type { OpsTask, RiskLevel, TaskStatus } from "@/lib/types";

const columns: TaskStatus[] = ["Not started", "In review", "Waiting seller", "Blocked", "Completed"];

function riskTone(risk: RiskLevel) {
  if (risk === "High") return "red";
  if (risk === "Medium") return "amber";
  return "green";
}

function statusStyle(status: TaskStatus) {
  return clsx(status === "Blocked" && "border-red-200 bg-red-50", status === "Completed" && "border-emerald-200 bg-emerald-50");
}

export function TaskBoard({ tasks, title = "Task board" }: { tasks: OpsTask[]; title?: string }) {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between gap-4"><h2 className="text-xl font-semibold text-ink">{title}</h2><Badge tone="blue">{tasks.length} active tasks</Badge></div>
      <div className="grid gap-4 xl:grid-cols-5">
        {columns.map((column) => {
          const columnTasks = tasks.filter((task) => task.status === column);
          return (
            <div key={column} className="min-h-48 rounded border border-line bg-slate-50 p-3">
              <div className="mb-3 flex items-center justify-between"><h3 className="text-sm font-semibold text-slate-700">{column}</h3><span className="rounded bg-white px-2 py-1 text-xs font-semibold text-slate-500">{columnTasks.length}</span></div>
              <div className="space-y-3">
                {columnTasks.map((task) => <Card key={task.id} className={clsx("p-4 shadow-none", statusStyle(task.status))}><div className="flex items-start justify-between gap-3"><div><p className="text-sm font-semibold text-ink">{task.task}</p>{task.caseName ? <p className="mt-1 text-xs text-slate-500">{task.caseName}</p> : null}</div><Badge tone={riskTone(task.risk)}>{task.risk}</Badge></div><div className="mt-4 space-y-2 text-xs text-slate-600"><p className="flex items-center gap-2"><UserRound className="h-3.5 w-3.5" aria-hidden="true" />{task.owner}</p><p className="flex items-center gap-2"><CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />{task.dueDate}</p></div></Card>)}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
