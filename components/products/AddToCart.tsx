"use client";

import { useState } from "react";
import { ShoppingBag, Minus, Plus, Loader2, RefreshCw } from "lucide-react";
import { Product } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

interface AddToCartProps {
  product: Product;
}

export function AddToCart({ product }: AddToCartProps) {
  const [quantity, setQuantity] = useState(1);
  const [isSubscribe, setIsSubscribe] = useState(false);
  const [loading, setLoading] = useState(false);

  const subscribePrice = product.price * 0.85; // 15% subscribe & save

  async function handleCheckout() {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          priceId: product.priceId,
          productName: product.name,
          quantity,
          mode: isSubscribe ? "subscription" : "payment",
        }),
      });
      const { url } = await res.json();
      if (url) window.location.href = url;
    } catch (err) {
      console.error("Checkout error:", err);
      alert("Checkout unavailable in demo mode. Connect Stripe to enable.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-gray-100 bg-gray-50 p-6 space-y-5">
      {/* Purchase type toggle */}
      <div className="flex rounded-xl bg-white border border-gray-200 overflow-hidden">
        <button
          onClick={() => setIsSubscribe(false)}
          className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
            !isSubscribe
              ? "bg-brand-600 text-white"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          One-time
        </button>
        <button
          onClick={() => setIsSubscribe(true)}
          className={`flex-1 py-2.5 text-sm font-medium transition-colors relative ${
            isSubscribe
              ? "bg-brand-600 text-white"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <RefreshCw className="inline h-3.5 w-3.5 mr-1" />
          Subscribe & Save
          {!isSubscribe && (
            <span className="absolute -top-2 right-2 badge bg-gold-100 text-gold-700 text-[10px]">
              15% off
            </span>
          )}
        </button>
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-gray-900">
          {formatPrice(isSubscribe ? subscribePrice * quantity : product.price * quantity)}
        </span>
        {isSubscribe && (
          <span className="text-sm text-gray-500 line-through">
            {formatPrice(product.price * quantity)}
          </span>
        )}
        <span className="text-sm text-gray-500">
          / {product.servings * quantity} servings
        </span>
      </div>

      {isSubscribe && (
        <p className="text-xs text-brand-600 font-medium">
          Save {formatPrice((product.price - subscribePrice) * quantity)}/month · Cancel anytime
        </p>
      )}

      {/* Quantity */}
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-gray-700">Quantity</span>
        <div className="flex items-center rounded-full border border-gray-200 bg-white overflow-hidden">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="flex h-9 w-9 items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="w-8 text-center text-sm font-medium">{quantity}</span>
          <button
            onClick={() => setQuantity(Math.min(6, quantity + 1))}
            className="flex h-9 w-9 items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Add to cart button */}
      <button
        onClick={handleCheckout}
        disabled={loading}
        className="btn-primary w-full text-base py-4 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {loading ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : (
          <ShoppingBag className="h-5 w-5" />
        )}
        {loading ? "Redirecting to checkout..." : `Add to Cart — ${formatPrice(isSubscribe ? subscribePrice * quantity : product.price * quantity)}`}
      </button>

      {/* Trust signals */}
      <div className="grid grid-cols-3 gap-2 pt-1">
        {[
          { icon: "🔒", label: "Secure checkout" },
          { icon: "🚚", label: "Free shipping $65+" },
          { icon: "↩️", label: "30-day returns" },
        ].map(({ icon, label }) => (
          <div key={label} className="text-center">
            <div className="text-base">{icon}</div>
            <div className="text-[10px] text-gray-500 mt-0.5 leading-tight">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
