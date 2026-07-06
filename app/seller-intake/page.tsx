import { IntakeForm } from "@/components/IntakeForm";
import { PageHeader, Section } from "@/components/Ui";

export default function SellerIntakePage() {
  return (
    <div>
      <PageHeader eyebrow="Seller intake" title="Structured seller information capture" description="Collect market, product, fulfillment, and registration signals so operations teams can route VAT, EPR, and product compliance reviews with less back-and-forth." />
      <Section title="Intake form" description="Saved values are stored locally in the browser and used by the triage and dashboard pages.">
        <IntakeForm />
      </Section>
    </div>
  );
}
