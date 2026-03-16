import { Metadata } from "next";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/products/ProductCard";
import { Filter, SlidersHorizontal } from "lucide-react";

export const metadata: Metadata = {
  title: "All Products",
  description:
    "Shop GoodFibes premium adaptogenic drink powders — formulated for gut health, cognitive performance, stress resilience, and metabolic energy.",
};

export default function ProductsPage() {
  const categories = Array.from(new Set(products.map((p) => p.category)));

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-12 bg-brand-50/50 border-b border-brand-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 mb-3">
              Our Formulas
            </p>
            <h1 className="font-display text-4xl font-bold text-gray-900 lg:text-5xl">
              Every formula,{" "}
              <span className="italic text-brand-600">a purpose.</span>
            </h1>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              Premium adaptogenic drink powders engineered for specific wellness
              outcomes. Research-backed ingredients at clinical doses. No
              fillers. No compromises.
            </p>
          </div>
        </div>
      </section>

      {/* Product grid */}
      <section className="section-padding bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3 mb-10">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <SlidersHorizontal className="h-4 w-4" />
              <span>Filter:</span>
            </div>
            <button className="badge bg-brand-600 text-white px-4 py-1.5 text-sm font-medium">
              All ({products.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                className="badge bg-gray-100 text-gray-600 hover:bg-brand-50 hover:text-brand-700 px-4 py-1.5 text-sm font-medium transition-colors"
              >
                {cat} ({products.filter((p) => p.category === cat).length})
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Bundle CTA */}
          <div className="mt-16 rounded-3xl bg-brand-950 text-white p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-400 mb-2">
                Best Value
              </p>
              <h2 className="font-display text-3xl font-bold">
                The Complete Stack
              </h2>
              <p className="mt-2 text-brand-300 max-w-md">
                All four formulas working synergistically — gut, brain, calm,
                and energy. The full GoodFibes ecosystem at 20% off.
              </p>
            </div>
            <div className="text-center flex-shrink-0">
              <p className="text-4xl font-bold">$189</p>
              <p className="text-brand-400 text-sm line-through">$235</p>
              <button className="btn-gold mt-4 px-8 py-3">
                Bundle & Save 20%
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
