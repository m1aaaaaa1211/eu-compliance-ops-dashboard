import { ArrowRight, BrainCircuit, ClipboardList, Network, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Badge, Card, PageHeader, Section } from "@/components/Ui";

const modules = [
  { title: "Seller Intake", copy: "Collect structured seller data across product categories, target markets, fulfillment model, and existing registrations.", icon: ClipboardList },
  { title: "Compliance Triage", copy: "Translate intake answers into VAT, EPR, and product compliance review signals with transparent local rules.", icon: ShieldCheck },
  { title: "Ops Dashboard", copy: "Coordinate owners, deadlines, case status, risk levels, and document readiness for multi-team delivery.", icon: Network },
  { title: "AI-assisted Playbook", copy: "Package SOPs, escalation paths, meeting notes, and email templates into repeatable operations workflows.", icon: BrainCircuit }
];

const capabilities = [
  "Cross-border ecommerce workflow mapping",
  "English communication for EU stakeholders",
  "Document readiness and case progress tracking",
  "SOP design for China-EU coordination",
  "AI-assisted intake, triage, and task generation"
];

export default function Home() {
  return (
    <div>
      <PageHeader eyebrow="Portfolio case study" title="EU Compliance Ops Dashboard" description="A front-end SaaS prototype showing how a European Office Operations Coordinator can structure seller onboarding, compliance triage, delivery tasks, and cross-border SOPs for ecommerce compliance services." />
      <section className="mb-8 grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
        <Card className="bg-white">
          <div className="flex flex-wrap gap-2"><Badge tone="green">VAT coordination</Badge><Badge tone="blue">EPR workflow</Badge><Badge tone="amber">Product compliance</Badge></div>
          <h2 className="mt-5 text-2xl font-semibold text-ink">Built for service delivery, not formal tax determination.</h2>
          <p className="mt-3 leading-7 text-slate-600">The prototype demonstrates operational judgment: asking the right seller questions, turning inputs into review workstreams, assigning owners, and escalating ambiguity to professional reviewers.</p>
          <Link href="/seller-intake" className="mt-6 inline-flex items-center gap-2 rounded bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800">Start intake <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </Card>
        <Card>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Role fit signals</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">{capabilities.map((item) => <li key={item} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" /><span>{item}</span></li>)}</ul>
        </Card>
      </section>
      <Section title="Core Modules" description="Each area mirrors a realistic compliance service delivery touchpoint.">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {modules.map((module) => { const Icon = module.icon; return <Card key={module.title}><Icon className="h-6 w-6 text-brand" aria-hidden="true" /><h3 className="mt-4 text-base font-semibold text-ink">{module.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{module.copy}</p></Card>; })}
        </div>
      </Section>
    </div>
  );
}
