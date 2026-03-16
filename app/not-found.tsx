import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-50/50 px-4">
      <div className="text-center max-w-md">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 mb-6">
          <Leaf className="h-8 w-8 text-brand-600" />
        </div>
        <h1 className="font-display text-4xl font-bold text-gray-900 mb-3">
          Page not found
        </h1>
        <p className="text-gray-600 mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-primary">
            Go Home
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/products" className="btn-secondary">
            Shop Products
          </Link>
        </div>
      </div>
    </div>
  );
}
