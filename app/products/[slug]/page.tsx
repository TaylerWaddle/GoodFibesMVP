import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Star, Package, ChevronRight } from "lucide-react";
import { getProductBySlug, products } from "@/lib/products";
import { AddToCart } from "@/components/products/AddToCart";
import { ProductTabs } from "@/components/products/ProductTabs";
import { ProductCard } from "@/components/products/ProductCard";
import { formatPrice } from "@/lib/utils";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      images: [
        { url: product.image, width: 800, height: 600, alt: product.name },
      ],
    },
  };
}

const badgeColors: Record<string, string> = {
  "Best Seller":       "bg-gold-100 text-gold-800 border-gold-200",
  "New":               "bg-brand-100 text-brand-800 border-brand-200",
  "Staff Pick":        "bg-purple-100 text-purple-800 border-purple-200",
  "Advanced Formula":  "bg-earth-100 text-earth-800 border-earth-200",
};

export default function ProductDetailPage({ params }: Props) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  const stackProducts = product.stacksWith
    ? products.filter((p) => product.stacksWith!.includes(p.slug))
    : [];

  return (
    <>
      {/* ── Breadcrumb ─────────────────────────────────────────── */}
      <div className="pt-24 pb-0 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-brand-600 transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link
            href="/products"
            className="hover:text-brand-600 transition-colors"
          >
            Products
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-gray-900 font-medium truncate">
            {product.name}
          </span>
        </nav>
      </div>

      {/* ── Hero: image + purchase panel ───────────────────────── */}
      <section className="section-padding pt-6 pb-0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start">

            {/* LEFT — sticky product image */}
            <div className="lg:sticky lg:top-24">
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-brand-50">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Overlays */}
                {product.badge && (
                  <div
                    className={`absolute top-4 left-4 inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-sm bg-white/80 ${
                      badgeColors[product.badge] ?? "bg-gray-100 text-gray-700 border-gray-200"
                    }`}
                  >
                    {product.badge}
                  </div>
                )}
                <div className="absolute top-4 right-4 inline-flex items-center rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 px-3 py-1 text-xs font-medium text-gray-700">
                  {product.category}
                </div>
              </div>

              {/* Trust badges under image */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { icon: "🌿", label: "100% Plant-Based" },
                  { icon: "🔬", label: "3rd-Party Tested" },
                  { icon: "↩️", label: "30-Day Guarantee" },
                ].map(({ icon, label }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center rounded-2xl border border-gray-100 bg-gray-50 p-3 text-center"
                  >
                    <span className="text-xl mb-1">{icon}</span>
                    <span className="text-[11px] text-gray-600 font-medium leading-tight">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT — product info + purchase panel */}
            <div>
              {/* Meta row */}
              <div className="flex items-center gap-2 mb-3">
                <span className="badge-green text-xs">{product.category}</span>
                <span className="text-xs text-gray-400">·</span>
                <span className="text-xs text-gray-500">
                  {product.servings} servings / container
                </span>
              </div>

              {/* Name + tagline */}
              <h1 className="font-display text-4xl font-bold leading-tight text-gray-900 lg:text-5xl">
                {product.name}
              </h1>
              <p className="mt-2 text-lg font-medium text-brand-600">
                {product.tagline}
              </p>

              {/* Star rating */}
              <div className="mt-3 flex items-center gap-2">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-gold-400 text-gold-400"
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-gray-900">4.9</span>
                <span className="text-sm text-gray-400">(142 reviews)</span>
                <span className="text-sm text-brand-600 font-medium cursor-pointer hover:underline">
                  Read reviews ↓
                </span>
              </div>

              {/* Short description */}
              <p className="mt-4 text-gray-600 leading-relaxed text-base border-b border-gray-100 pb-5">
                {product.description}
              </p>

              {/* Quick benefit pills */}
              <div className="mt-4 flex flex-wrap gap-2">
                {product.benefits.slice(0, 4).map((b) => (
                  <span
                    key={b}
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 border border-brand-100 px-3 py-1 text-xs font-medium text-brand-700"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-500 flex-shrink-0" />
                    {b}
                  </span>
                ))}
              </div>

              {/* Price */}
              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-gray-900">
                  {formatPrice(product.price)}
                </span>
                <span className="text-sm text-gray-500">
                  · {formatPrice(product.price / product.servings)} per serving
                </span>
              </div>

              {/* Add to cart — desktop */}
              <div className="mt-4">
                <AddToCart product={product} />
              </div>

              {/* Back link */}
              <Link
                href="/products"
                className="mt-5 inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-brand-600 transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to all products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Tabbed detail section ──────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="flex items-center gap-3 mb-8">
            <Package className="h-5 w-5 text-brand-600" />
            <h2 className="font-display text-2xl font-bold text-gray-900">
              Product Details
            </h2>
          </div>

          <ProductTabs product={product} />
        </div>
      </section>

      {/* ── Stack section ──────────────────────────────────────── */}
      {stackProducts.length > 0 && (
        <section className="section-padding bg-brand-50/50 border-t border-brand-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 mb-1">
                Build your stack
              </p>
              <h2 className="font-display text-3xl font-bold text-gray-900">
                Pairs perfectly with {product.name}
              </h2>
              <p className="mt-2 text-gray-500 max-w-xl">
                These formulas were designed to work synergistically. Many
                customers combine two or three for a full-spectrum daily
                protocol.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {stackProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Reviews placeholder ────────────────────────────────── */}
      <section className="section-padding bg-white border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-display text-3xl font-bold text-gray-900">
                Customer Reviews
              </h2>
              <p className="text-gray-500 mt-1">
                Verified purchasers of {product.name}
              </p>
            </div>
            <div className="text-center">
              <p className="font-display text-5xl font-bold text-gray-900">
                4.9
              </p>
              <div className="flex gap-0.5 justify-center mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-1">142 reviews</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "Alex M.",
                date: "Verified Purchase · 3 weeks ago",
                rating: 5,
                title: "Finally something that actually works",
                body: `I've been taking ${product.name} every morning for 3 weeks. The change in my energy levels and digestion is genuinely noticeable. Not a placebo — I tracked it with my Oura ring.`,
              },
              {
                name: "Sarah K.",
                date: "Verified Purchase · 1 month ago",
                rating: 5,
                title: "Worth every penny",
                body: `The ingredient transparency sold me. Every dose is disclosed, every ingredient is organic. I've tried everything — this is the real deal. My morning routine is incomplete without it.`,
              },
              {
                name: "James T.",
                date: "Verified Purchase · 6 weeks ago",
                rating: 5,
                title: "Skeptic turned believer",
                body: `I'm a biochemist and I picked this apart before buying. The formulation is legitimately excellent — clinical doses, no proprietary blends, quality extracts. I've been recommending it to patients.`,
              },
            ].map(({ name, date, rating, title, body }) => (
              <div
                key={name}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center gap-0.5 mb-2">
                  {[...Array(rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-gold-400 text-gold-400"
                    />
                  ))}
                </div>
                <p className="font-semibold text-gray-900 text-sm">{title}</p>
                <p className="text-xs text-gray-500 mt-0.5 mb-3">{date}</p>
                <p className="text-sm text-gray-600 leading-relaxed">{body}</p>
                <p className="mt-3 text-xs font-semibold text-gray-900">
                  — {name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── More products ──────────────────────────────────────── */}
      {related.length > 0 && (
        <section className="section-padding bg-brand-50/50 border-t border-brand-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-display text-3xl font-bold text-gray-900">
                More from GoodFibes
              </h2>
              <Link
                href="/products"
                className="text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors flex items-center gap-1"
              >
                View all <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
