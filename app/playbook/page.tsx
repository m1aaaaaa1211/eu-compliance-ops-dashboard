import { Mail, MessageSquareWarning, NotebookTabs, UsersRound } from "lucide-react";
import { Badge, Card, PageHeader, Section } from "@/components/Ui";
import { complianceDisclaimer } from "@/components/Disclaimer";

const sop = [
  "China sales or account team submits structured intake and product list.",
  "Operations coordinator checks completeness and assigns VAT / EPR / product compliance owners.",
  "EU reviewer confirms professional interpretation, missing evidence, and market-specific risks.",
  "Coordinator sends seller-facing request list, tracks deadlines, and updates dashboard status.",
  "Weekly China-EU sync reviews blockers, handoffs, due dates, and escalation items."
];

const escalations = [
  { trigger: "Seller launch date is within 10 business days", action: "Mark High risk, notify reviewer and account owner same day." },
  { trigger: "Missing VAT/EPR registration evidence", action: "Move task to Waiting seller and send document checklist." },
  { trigger: "Contradictory product compliance claims", action: "Block launch recommendation pending professional review." },
  { trigger: "Reviewer decision changes scope", action: "Update case notes, deadline, owner, and seller-facing email." }
];

const emailTemplate = [
  "Subject: EU compliance document request for [Seller / Market]",
  "",
  "Hi [Name],",
  "",
  "Thank you for sharing the initial seller information. Based on our preliminary operations triage, we need the following materials for professional review:",
  "",
  "1. [Document item]",
  "2. [Document item]",
  "3. [Document item]",
  "",
  "Please note: Preliminary triage only, subject to professional review. Not tax or legal advice.",
  "",
  "Best regards,",
  "[Your Name]"
].join("\n");

const meetingTemplate = [
  "Meeting: China-EU compliance operations sync",
  "Date: [YYYY-MM-DD]",
  "Attendees: [Names]",
  "",
  "1. New cases opened",
  "2. High-risk or blocked cases",
  "3. Seller document gaps",
  "4. Reviewer decisions needed",
  "5. Owner / deadline changes",
  "6. Follow-up actions before next sync"
].join("\n");

export default function PlaybookPage() {
  return (
    <div>
      <PageHeader eyebrow="Operations playbook" title="European Office Operations Playbook" description="Repeatable SOPs, escalation rules, and communication templates for coordinating cross-border ecommerce compliance service delivery." />
      <Section title="China-EU collaboration SOP" description="Designed for operational clarity across time zones, reviewers, sales teams, and sellers.">
        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <Card><UsersRound className="h-6 w-6 text-brand" aria-hidden="true" /><ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-slate-700">{sop.map((item) => <li key={item}>{item}</li>)}</ol></Card>
          <Card><MessageSquareWarning className="h-6 w-6 text-accent" aria-hidden="true" /><h3 className="mt-4 font-semibold text-ink">Escalation mechanism</h3><div className="mt-4 divide-y divide-line">{escalations.map((item) => <div key={item.trigger} className="py-3"><p className="text-sm font-semibold text-ink">{item.trigger}</p><p className="mt-1 text-sm text-slate-600">{item.action}</p></div>)}</div></Card>
        </div>
      </Section>
      <Section title="Templates" description="Reusable English artifacts for seller communication and internal coordination.">
        <div className="grid gap-5 lg:grid-cols-2">
          <Card><div className="mb-3 flex items-center gap-2"><Mail className="h-5 w-5 text-brand" aria-hidden="true" /><h3 className="font-semibold text-ink">Seller email template</h3></div><pre className="whitespace-pre-wrap rounded border border-line bg-slate-50 p-4 text-sm leading-6 text-slate-700">{emailTemplate}</pre></Card>
          <Card><div className="mb-3 flex items-center gap-2"><NotebookTabs className="h-5 w-5 text-brand" aria-hidden="true" /><h3 className="font-semibold text-ink">Meeting minutes template</h3></div><pre className="whitespace-pre-wrap rounded border border-line bg-slate-50 p-4 text-sm leading-6 text-slate-700">{meetingTemplate}</pre></Card>
        </div>
      </Section>
      <Card><Badge tone="amber">{complianceDisclaimer}</Badge><p className="mt-3 text-sm leading-6 text-slate-600">This playbook frames operational workflow and reviewer handoff. It deliberately avoids presenting the prototype as a formal tax, legal, or certification decision tool.</p></Card>
    </div>
  );
}
