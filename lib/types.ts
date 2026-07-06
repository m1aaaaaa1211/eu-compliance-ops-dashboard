export type Market = "Germany" | "France" | "Italy" | "Spain" | "Netherlands" | "UK";
export type ProductCategory = "Packaging" | "Electronics" | "Battery products" | "Textiles" | "Cosmetics" | "Home goods";
export type FulfillmentModel = "Merchant fulfilled" | "EU warehouse" | "Amazon FBA" | "3PL in EU";
export type RiskLevel = "Low" | "Medium" | "High";
export type TaskStatus = "Not started" | "In review" | "Waiting seller" | "Blocked" | "Completed";

export type SellerIntake = {
  sellerName: string;
  contactEmail: string;
  marketplace: string;
  targetMarkets: Market[];
  productCategories: ProductCategory[];
  fulfillmentModel: FulfillmentModel;
  hasEuEntity: boolean;
  hasVatRegistration: boolean;
  hasEprRegistration: boolean;
  monthlyOrderVolume: string;
  notes: string;
};

export type OpsTask = {
  id: string;
  task: string;
  owner: string;
  dueDate: string;
  status: TaskStatus;
  risk: RiskLevel;
  caseName?: string;
};

export type TriageResult = {
  riskLevel: RiskLevel;
  reviewAreas: string[];
  requiredDocuments: string[];
  nextSteps: string[];
  opsTasks: OpsTask[];
};
