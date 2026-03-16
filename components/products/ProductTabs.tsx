"use client";

import { useState } from "react";
import { CheckCircle2, FlaskConical, Leaf, BookOpen, Info } from "lucide-react";
import { Product } from "@/lib/products";
import { AddToCart } from "./AddToCart";

type Tab = "overview" | "ingredients" | "nutrition" | "how-to-use";

const TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "overview",    label: "Overview",      icon: BookOpen   },
  { id: "ingredients", label: "Ingredients",   icon: FlaskConical },
  { id: "nutrition",   label: "Nutrition",     icon: Leaf       },
  { id: "how-to-use",  label: "How to Use",    icon: Info       },
];

interface Props {
  product: Product;
}

export function ProductTabs({ product }: Props) {
  const [active, setActive] = useState<Tab>("overview");

  return (
    <div>
      {/* ── Tab strip ─────────────────────────────────────────── */}
      <div className="flex gap-1 rounded-2xl bg-gray-100 p-1 mb-8">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActive(id)}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium transition-all duration-200 ${
              active === id
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <Icon className="h-3.5 w-3.5 flex-shrink-0" />
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>

      {/* ── Overview ──────────────────────────────────────────── */}
      {active === "overview" && (
        <div className="space-y-8 animate-fade-in">
          {/* Long description */}
          <p className="text-gray-600 leading-relaxed text-base">
            {product.longDescription}
          </p>

          {/* Benefit cards */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">
              Health System Benefits
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {product.benefitDetails.map((b) => (
                <div
                  key={b.system}
                  className="flex gap-3 rounded-2xl border border-gray-100 bg-gray-50 p-4 hover:border-brand-200 hover:bg-brand-50/30 transition-colors"
                >
                  <span className="text-2xl flex-shrink-0 mt-0.5">{b.icon}</span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-brand-600 mb-0.5">
                      {b.system}
                    </p>
                    <p className="text-sm font-semibold text-gray-900 mb-1">
                      {b.headline}
                    </p>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {b.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key benefits checklist */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">
              Key Benefits
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {product.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-brand-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile-only AddToCart */}
          <div className="lg:hidden pt-2">
            <AddToCart product={product} />
          </div>
        </div>
      )}

      {/* ── Ingredients ───────────────────────────────────────── */}
      {active === "ingredients" && (
        <div className="space-y-8 animate-fade-in">
          {/* Active ingredients table */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">
              Active Ingredients &amp; Doses
            </h3>
            <div className="rounded-2xl overflow-hidden border border-gray-200">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider">
                      Ingredient
                    </th>
                    <th className="text-right px-4 py-3 font-semibold text-xs uppercase tracking-wider w-20">
                      Amount
                    </th>
                    <th className="hidden sm:table-cell text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider">
                      Purpose
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {product.ingredients.map((ing, i) => (
                    <tr
                      key={ing.name}
                      className={`transition-colors hover:bg-brand-50/40 ${
                        i % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                      }`}
                    >
                      <td className="px-4 py-3 font-medium text-gray-900 text-sm">
                        {ing.name}
                      </td>
                      <td className="px-4 py-3 text-right font-bold text-brand-600 text-sm whitespace-nowrap">
                        {ing.amount}
                      </td>
                      <td className="hidden sm:table-cell px-4 py-3 text-gray-500 text-xs">
                        {ing.benefit}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile benefit list (visible on small screens only) */}
            <div className="sm:hidden mt-4 space-y-2">
              {product.ingredients.map((ing) => (
                <p key={ing.name} className="text-xs text-gray-500">
                  <span className="font-semibold text-gray-700">{ing.name}:</span>{" "}
                  {ing.benefit}
                </p>
              ))}
            </div>
          </div>

          {/* Full / other ingredients */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">
              Full Ingredient Label
            </h3>
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
              <p className="text-sm text-gray-700 leading-relaxed">
                {product.fullIngredients.join(", ")}.
              </p>
              <p className="mt-3 text-xs text-gray-400">
                Manufactured in a GMP-certified facility. Tested for identity,
                potency, and purity by an independent third-party laboratory.
                Certificate of Analysis available on request.
              </p>
            </div>
          </div>

          {/* Transparency note */}
          <div className="flex gap-3 rounded-2xl border border-brand-100 bg-brand-50 p-4">
            <FlaskConical className="h-5 w-5 text-brand-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-brand-800">
              <span className="font-semibold">No proprietary blends.</span>{" "}
              Every ingredient and every dose is fully disclosed. No hidden
              fillers, no underdosed actives, no exceptions.
            </p>
          </div>
        </div>
      )}

      {/* ── Nutrition ─────────────────────────────────────────── */}
      {active === "nutrition" && (
        <div className="animate-fade-in">
          <div className="max-w-sm">
            {/* Styled nutrition panel */}
            <div className="rounded-2xl border-2 border-gray-900 overflow-hidden">
              {/* Header */}
              <div className="bg-gray-900 text-white px-5 py-4">
                <p className="text-2xl font-black leading-none">
                  Nutrition Facts
                </p>
                <div className="mt-2 pt-2 border-t border-gray-600">
                  <p className="text-sm font-bold">
                    {product.servings} servings per container
                  </p>
                  <div className="flex items-baseline justify-between mt-0.5">
                    <span className="text-sm">Serving size</span>
                    <span className="text-sm font-bold">
                      {product.nutritionFacts[0]?.value}
                    </span>
                  </div>
                </div>
              </div>

              {/* Calories row */}
              <div className="px-5 py-2 border-b-8 border-gray-900 bg-white flex items-end justify-between">
                <div>
                  <p className="text-xs font-bold">Amount per serving</p>
                  <p className="text-4xl font-black leading-none">
                    {product.nutritionFacts[1]?.value}
                  </p>
                </div>
                <p className="text-sm font-bold mb-1">Calories</p>
              </div>

              {/* % DV header */}
              <div className="px-5 py-1 border-b border-gray-300 bg-white">
                <p className="text-xs text-right font-bold">% Daily Value*</p>
              </div>

              {/* Nutrient rows */}
              <div className="bg-white divide-y divide-gray-200">
                {product.nutritionFacts.slice(2).map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-center justify-between px-5 py-1.5"
                  >
                    <span className="text-sm text-gray-800">{fact.label}</span>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="font-semibold">{fact.value}</span>
                      {fact.dv && fact.dv !== "" && (
                        <span className="font-bold w-10 text-right">
                          {fact.dv}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="bg-gray-50 px-5 py-3 border-t border-gray-900">
                <p className="text-xs text-gray-500">
                  * Percent Daily Values are based on a 2,000 calorie diet.
                </p>
              </div>
            </div>

            {/* Allergen info */}
            <div className="mt-4 rounded-xl border border-gray-200 bg-gray-50 p-4 text-xs text-gray-500 space-y-1">
              <p className="font-semibold text-gray-700">Allergen Information</p>
              <p>
                Free from: gluten, dairy, soy, eggs, tree nuts, peanuts,
                shellfish, artificial colours and sweeteners.
              </p>
              <p>Produced in a facility that also handles tree nuts.</p>
            </div>
          </div>
        </div>
      )}

      {/* ── How to Use ────────────────────────────────────────── */}
      {active === "how-to-use" && (
        <div className="space-y-6 animate-fade-in">
          {/* Instructions */}
          <div className="rounded-2xl bg-brand-600 text-white p-6">
            <h3 className="font-display text-xl font-bold mb-3 flex items-center gap-2">
              <Info className="h-5 w-5 text-brand-200" />
              Directions
            </h3>
            <p className="text-brand-100 leading-relaxed">{product.howToUse}</p>
          </div>

          {/* Step-by-step */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">
              Step by Step
            </h3>
            <div className="space-y-3">
              {[
                {
                  step: "01",
                  title: "Measure",
                  desc: `Add one level scoop (${product.nutritionFacts[0]?.value}) to your cup or shaker.`,
                },
                {
                  step: "02",
                  title: "Mix",
                  desc: "Pour 10–12 oz of water (cold or room temp) over the powder. Stir or shake for 10–15 seconds.",
                },
                {
                  step: "03",
                  title: "Drink",
                  desc: "Consume immediately. No need to wait — the benefits begin with absorption.",
                },
                {
                  step: "04",
                  title: "Repeat",
                  desc: "Same time every day. Consistency is the mechanism. The compounding happens over weeks, not hours.",
                },
              ].map(({ step, title, desc }) => (
                <div
                  key={step}
                  className="flex gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4"
                >
                  <span className="font-display text-3xl font-bold text-gray-200 leading-none flex-shrink-0 w-10">
                    {step}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{title}</p>
                    <p className="text-sm text-gray-500 mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stacking suggestions */}
          {product.stacksWith && product.stacksWith.length > 0 && (
            <div className="rounded-2xl border border-gold-200 bg-gold-50 p-5">
              <h3 className="text-sm font-bold text-gold-800 mb-2 flex items-center gap-2">
                <span>⚡</span> Stack it for better results
              </h3>
              <p className="text-sm text-gold-700 leading-relaxed">
                {product.name} was designed to work synergistically with{" "}
                {product.stacksWith.length > 1
                  ? `the ${product.stacksWith.length} other formulas`
                  : "another GoodFibes formula"}{" "}
                in our lineup. Many customers take their GoodFibes Original in
                the morning and rotate their second formula based on daily
                needs.
              </p>
            </div>
          )}

          {/* Warnings */}
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-xs font-semibold text-gray-700 mb-1">
              Cautions
            </p>
            <p className="text-xs text-gray-500 leading-relaxed">
              Keep out of reach of children. Consult your healthcare provider
              before use if pregnant, nursing, or taking medications. Do not
              exceed the recommended serving. Store in a cool, dry place away
              from direct sunlight.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
