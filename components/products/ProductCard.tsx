import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star, FlaskConical } from "lucide-react";
import { Product } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  variant?: "default" | "compact";
}

const badgeColors: Record<string, string> = {
  "Best Seller":      "bg-gold-100 text-gold-700",
  "New":              "bg-brand-100 text-brand-700",
  "Staff Pick":       "bg-earth-100 text-earth-700",
  "Advanced Formula": "bg-purple-100 text-purple-700",
};

export function ProductCard({ product, variant = "default" }: ProductCardProps) {
  const href = `/products/${product.slug}`;

  return (
    // Outer wrapper is position:relative so the stretched Link overlay works
    <div className="card group flex flex-col overflow-hidden relative">

      {/* ── Product image ─────────────────────────────────────── */}
      <div className="relative h-56 overflow-hidden bg-brand-50">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Gradient overlay on hover for "view details" affordance */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold text-gray-900">
            View Product <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>

        {product.badge && (
          <span
            className={`absolute top-3 left-3 badge text-xs font-semibold z-10 ${
              badgeColors[product.badge] ?? "bg-gray-100 text-gray-700"
            }`}
          >
            {product.badge}
          </span>
        )}
        <div className="absolute top-3 right-3 badge bg-white/90 text-gray-600 text-xs backdrop-blur-sm z-10">
          {product.category}
        </div>
      </div>

      {/* ── Card body ─────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col p-5">
        {/* Name + price */}
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-display text-lg font-semibold text-gray-900 leading-tight group-hover:text-brand-700 transition-colors">
            {product.name}
          </h3>
          <span className="text-lg font-bold text-brand-700 whitespace-nowrap">
            {formatPrice(product.price)}
          </span>
        </div>

        <p className="text-xs font-medium text-brand-600 mb-2">
          {product.tagline}
        </p>

        <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 flex-1">
          {product.description}
        </p>

        {/* Key ingredient preview */}
        <div className="mt-3 flex flex-wrap gap-1">
          {product.ingredients.slice(0, 3).map((ing) => (
            <span
              key={ing.name}
              className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-medium text-brand-700"
            >
              <FlaskConical className="h-2.5 w-2.5" />
              {ing.name.split(" ")[0]} {/* First word only to keep pills short */}
            </span>
          ))}
          {product.ingredients.length > 3 && (
            <span className="inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-500">
              +{product.ingredients.length - 3} more
            </span>
          )}
        </div>

        {/* Stars + servings */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
            ))}
            <span className="ml-1 text-xs text-gray-500">(142)</span>
          </div>
          <span className="text-xs text-gray-500">{product.servings} servings</span>
        </div>

        {/* CTA row */}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-gray-100 pt-4">
          <span className="text-xs text-gray-400">
            {formatPrice(product.price / product.servings)} / serving
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 group-hover:gap-2.5 transition-all">
            View & Buy
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>

      {/*
        Stretched link — a full-card invisible anchor sits on top of everything.
        It makes the entire card clickable without nesting interactive elements.
        z-index is below the badge/overlay z-10 items but covers the whole card.
      */}
      <Link
        href={href}
        className="absolute inset-0 z-[5] rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        aria-label={`View ${product.name} — ${formatPrice(product.price)}`}
      />
    </div>
  );
}
