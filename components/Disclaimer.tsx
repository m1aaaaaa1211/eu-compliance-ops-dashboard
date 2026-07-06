import { AlertTriangle } from "lucide-react";

export const complianceDisclaimer =
  "Preliminary triage only, subject to professional review. Not tax or legal advice.";

export function Disclaimer() {
  return (
    <div className="flex items-start gap-3 rounded border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <p>{complianceDisclaimer}</p>
    </div>
  );
}
