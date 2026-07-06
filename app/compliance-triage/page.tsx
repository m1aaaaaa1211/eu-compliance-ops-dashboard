import { TriageResultPanel } from "@/components/TriageResult";
import { PageHeader } from "@/components/Ui";

export default function ComplianceTriagePage() {
  return (
    <div>
      <PageHeader eyebrow="Compliance triage" title="VAT / EPR / product compliance screening" description="A transparent mock-rule engine converts intake answers into review areas, required documents, next steps, and operational tasks." />
      <TriageResultPanel />
    </div>
  );
}
