import { complianceDisclaimer } from "@/components/Disclaimer";
import type { OpsTask, RiskLevel, SellerIntake, TriageResult } from "@/lib/types";

export const defaultIntake: SellerIntake = {
  sellerName: "Nordic Home CN",
  contactEmail: "ops@example.com",
  marketplace: "Amazon + Shopify",
  targetMarkets: ["Germany", "France", "UK"],
  productCategories: ["Packaging", "Electronics", "Battery products"],
  fulfillmentModel: "Amazon FBA",
  hasEuEntity: false,
  hasVatRegistration: false,
  hasEprRegistration: false,
  monthlyOrderVolume: "1,000-5,000",
  notes: "Launching kitchen devices with batteries through Amazon FBA and Shopify DTC."
};

function addUnique(items: string[], value: string) {
  if (!items.includes(value)) items.push(value);
}

function dueDate(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function riskScoreToLevel(score: number): RiskLevel {
  if (score >= 5) return "High";
  if (score >= 3) return "Medium";
  return "Low";
}

export function runComplianceTriage(intake: SellerIntake): TriageResult {
  const reviewAreas: string[] = [];
  const requiredDocuments: string[] = ["Business registration certificate", "Authorized representative/contact details", "Product list with HS/category mapping"];
  const nextSteps: string[] = ["Validate seller intake completeness", "Route findings to professional reviewer", complianceDisclaimer];
  const tasks: OpsTask[] = [];
  let score = 1;

  const hasGermanyOrFrance = intake.targetMarkets.includes("Germany") || intake.targetMarkets.includes("France");
  const hasPackaging = intake.productCategories.includes("Packaging");
  const hasElectronics = intake.productCategories.includes("Electronics");
  const hasBattery = intake.productCategories.includes("Battery products");
  const hasEuFulfillment = ["EU warehouse", "Amazon FBA", "3PL in EU"].includes(intake.fulfillmentModel);
  const hasUk = intake.targetMarkets.includes("UK");

  if (hasGermanyOrFrance && hasPackaging) {
    score += 2;
    addUnique(reviewAreas, "Packaging EPR review for Germany / France");
    addUnique(requiredDocuments, "Packaging material and annual volume estimate");
    addUnique(requiredDocuments, "Existing EPR registration numbers, if any");
    nextSteps.push("Confirm DE/FR packaging obligations and registration status with EPR specialist.");
    tasks.push({ id: "epr-packaging", task: "Review packaging EPR scope for Germany / France", owner: "EPR Specialist", dueDate: dueDate(3), status: "In review", risk: "Medium" });
  }

  if (hasElectronics) {
    score += 2;
    addUnique(reviewAreas, "WEEE and product compliance review");
    addUnique(requiredDocuments, "Product technical file or compliance declaration");
    addUnique(requiredDocuments, "CE marking evidence and user manual");
    nextSteps.push("Check WEEE registration needs and product compliance evidence before launch.");
    tasks.push({ id: "weee-product", task: "Assess WEEE and product compliance evidence", owner: "Product Compliance Lead", dueDate: dueDate(4), status: "Not started", risk: "Medium" });
  }

  if (hasBattery) {
    score += 2;
    addUnique(reviewAreas, "Battery EPR review");
    addUnique(requiredDocuments, "Battery chemistry, weight, and supplier declaration");
    nextSteps.push("Confirm battery producer responsibility workflow and documentation gaps.");
    tasks.push({ id: "battery-epr", task: "Map battery EPR obligations", owner: "EPR Specialist", dueDate: dueDate(5), status: "Not started", risk: "High" });
  }

  if (hasEuFulfillment) {
    score += 2;
    addUnique(reviewAreas, "VAT registration and filing review");
    addUnique(requiredDocuments, "EU warehouse/FBA inventory country list");
    addUnique(requiredDocuments, "Sales channel reports and first stock movement date");
    nextSteps.push("Review VAT registration and ongoing filing implications for EU stock locations.");
    tasks.push({ id: "vat-fulfillment", task: "Check VAT registration and filing trigger", owner: "VAT Coordinator", dueDate: dueDate(2), status: "In review", risk: "High" });
  }

  if (hasUk) {
    score += 1;
    addUnique(reviewAreas, "UK VAT / UKCA screening");
    addUnique(requiredDocuments, "UK sales forecast and product marking evidence");
    nextSteps.push("Screen UK VAT and UKCA needs with market-specific reviewer.");
    tasks.push({ id: "uk-review", task: "Screen UK VAT / UKCA considerations", owner: "UK Compliance Reviewer", dueDate: dueDate(6), status: "Not started", risk: "Medium" });
  }

  if (!intake.hasVatRegistration && hasEuFulfillment) score += 1;
  if (!intake.hasEprRegistration && (hasPackaging || hasBattery || hasElectronics)) score += 1;

  tasks.push({ id: "seller-docs", task: "Collect missing seller documents and confirm intake answers", owner: "Operations Coordinator", dueDate: dueDate(1), status: "Waiting seller", risk: riskScoreToLevel(score) });

  return {
    riskLevel: riskScoreToLevel(score),
    reviewAreas: reviewAreas.length ? reviewAreas : ["No immediate high-signal VAT/EPR/product compliance trigger from selected mock rules"],
    requiredDocuments,
    nextSteps,
    opsTasks: tasks
  };
}

export function getStoredIntake(): SellerIntake {
  if (typeof window === "undefined") return defaultIntake;
  const raw = window.localStorage.getItem("eu-compliance-intake");
  if (!raw) return defaultIntake;
  try {
    return { ...defaultIntake, ...JSON.parse(raw) };
  } catch {
    return defaultIntake;
  }
}

export function saveStoredIntake(intake: SellerIntake) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem("eu-compliance-intake", JSON.stringify(intake));
  }
}
