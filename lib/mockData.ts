import type { OpsTask } from "@/lib/types";

export const mockCases: OpsTask[] = [
  { id: "case-001", caseName: "DE FBA launch", task: "Confirm VAT registration packet", owner: "VAT Coordinator", dueDate: "2026-07-09", status: "In review", risk: "High" },
  { id: "case-002", caseName: "FR packaging renewal", task: "Collect packaging tonnage forecast", owner: "EPR Specialist", dueDate: "2026-07-11", status: "Waiting seller", risk: "Medium" },
  { id: "case-003", caseName: "Electronics expansion", task: "Review CE/WEEE evidence", owner: "Product Compliance Lead", dueDate: "2026-07-12", status: "Not started", risk: "Medium" },
  { id: "case-004", caseName: "UK store setup", task: "Check UK VAT / UKCA handoff", owner: "UK Compliance Reviewer", dueDate: "2026-07-15", status: "Blocked", risk: "High" },
  { id: "case-005", caseName: "Low-risk DTC", task: "Archive completed intake summary", owner: "Operations Coordinator", dueDate: "2026-07-08", status: "Completed", risk: "Low" }
];
