"use client";

import { useEffect, useState } from "react";
import { Check, Save } from "lucide-react";
import { defaultIntake, saveStoredIntake } from "@/lib/rules";
import type { FulfillmentModel, Market, ProductCategory, SellerIntake } from "@/lib/types";
import { Badge, Card } from "@/components/Ui";

const markets: Market[] = ["Germany", "France", "Italy", "Spain", "Netherlands", "UK"];
const categories: ProductCategory[] = ["Packaging", "Electronics", "Battery products", "Textiles", "Cosmetics", "Home goods"];
const fulfillmentModels: FulfillmentModel[] = ["Merchant fulfilled", "EU warehouse", "Amazon FBA", "3PL in EU"];
const registrationFields: { key: "hasEuEntity" | "hasVatRegistration" | "hasEprRegistration"; label: string }[] = [
  { key: "hasEuEntity", label: "EU entity exists" },
  { key: "hasVatRegistration", label: "VAT registered" },
  { key: "hasEprRegistration", label: "EPR registered" }
];

function toggleItem<T extends string>(items: T[], item: T) {
  return items.includes(item) ? items.filter((value) => value !== item) : [...items, item];
}

export function IntakeForm() {
  const [intake, setIntake] = useState<SellerIntake>(defaultIntake);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const raw = window.localStorage.getItem("eu-compliance-intake");
    if (raw) setIntake({ ...defaultIntake, ...JSON.parse(raw) });
  }, []);

  function update<K extends keyof SellerIntake>(key: K, value: SellerIntake[K]) {
    setIntake((current) => ({ ...current, [key]: value }));
    setSaved(false);
  }

  function save() {
    saveStoredIntake(intake);
    setSaved(true);
  }

  return (
    <Card>
      <div className="grid gap-5 lg:grid-cols-2">
        <label className="block text-sm font-medium text-slate-700">Seller name<input className="mt-2 w-full rounded border border-line px-3 py-2" value={intake.sellerName} onChange={(event) => update("sellerName", event.target.value)} /></label>
        <label className="block text-sm font-medium text-slate-700">Contact email<input className="mt-2 w-full rounded border border-line px-3 py-2" value={intake.contactEmail} onChange={(event) => update("contactEmail", event.target.value)} /></label>
        <label className="block text-sm font-medium text-slate-700">Marketplace / channels<input className="mt-2 w-full rounded border border-line px-3 py-2" value={intake.marketplace} onChange={(event) => update("marketplace", event.target.value)} /></label>
        <label className="block text-sm font-medium text-slate-700">Monthly order volume<select className="mt-2 w-full rounded border border-line px-3 py-2" value={intake.monthlyOrderVolume} onChange={(event) => update("monthlyOrderVolume", event.target.value)}><option>Under 500</option><option>500-1,000</option><option>1,000-5,000</option><option>5,000+</option></select></label>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <div>
          <p className="text-sm font-semibold text-ink">Target markets</p>
          <div className="mt-3 flex flex-wrap gap-2">{markets.map((market) => <button key={market} type="button" onClick={() => update("targetMarkets", toggleItem(intake.targetMarkets, market))} className="rounded border border-line px-3 py-2 text-sm data-[selected=true]:border-brand data-[selected=true]:bg-teal-50 data-[selected=true]:text-brand" data-selected={intake.targetMarkets.includes(market)}>{market}</button>)}</div>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Product categories</p>
          <div className="mt-3 flex flex-wrap gap-2">{categories.map((category) => <button key={category} type="button" onClick={() => update("productCategories", toggleItem(intake.productCategories, category))} className="rounded border border-line px-3 py-2 text-sm data-[selected=true]:border-brand data-[selected=true]:bg-teal-50 data-[selected=true]:text-brand" data-selected={intake.productCategories.includes(category)}>{category}</button>)}</div>
        </div>
        <label className="block text-sm font-medium text-slate-700">Fulfillment model<select className="mt-3 w-full rounded border border-line px-3 py-2" value={intake.fulfillmentModel} onChange={(event) => update("fulfillmentModel", event.target.value as FulfillmentModel)}>{fulfillmentModels.map((model) => <option key={model}>{model}</option>)}</select></label>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {registrationFields.map((item) => <label key={item.key} className="flex items-center justify-between rounded border border-line px-3 py-2 text-sm text-slate-700"><span>{item.label}</span><input type="checkbox" checked={intake[item.key]} onChange={(event) => update(item.key, event.target.checked)} /></label>)}
      </div>

      <label className="mt-6 block text-sm font-medium text-slate-700">Operational notes<textarea className="mt-2 min-h-24 w-full rounded border border-line px-3 py-2" value={intake.notes} onChange={(event) => update("notes", event.target.value)} /></label>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="button" onClick={save} className="inline-flex items-center gap-2 rounded bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"><Save className="h-4 w-4" aria-hidden="true" />Save intake</button>
        {saved ? <Badge tone="green"><Check className="mr-1 h-3.5 w-3.5" aria-hidden="true" />Saved for triage</Badge> : <Badge tone="neutral">Changes are local until saved</Badge>}
      </div>
    </Card>
  );
}
