import Link from "next/link";
import { Leaf, Instagram, Twitter, Youtube } from "lucide-react";

const footerLinks = {
  Products: [
    { label: "GoodFibes Original", href: "/products/goodfibes-original" },
    { label: "Focus Blend", href: "/products/focus-blend" },
    { label: "Calm Blend", href: "/products/calm-blend" },
    { label: "Gut + Energy Mix", href: "/products/gut-energy-mix" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Science", href: "/science" },
    { label: "Knowledge Hub", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  Support: [
    { label: "FAQ", href: "/faq" },
    { label: "Shipping & Returns", href: "/shipping" },
    { label: "My Account", href: "/login" },
    { label: "Subscribe & Save", href: "/products" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-brand-950 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top section */}
        <div className="py-16 grid grid-cols-1 gap-12 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 w-fit group">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 transition-transform group-hover:scale-105">
                <Leaf className="h-4 w-4 text-white" />
              </div>
              <span className="font-display text-xl font-bold tracking-tight">
                Good<span className="text-brand-400">Fibes</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-brand-300 leading-relaxed max-w-xs">
              Intentional wellness at the intersection of ancestral wisdom and
              modern nutritional science. One scoop. Every day. Feel the
              difference.
            </p>
            {/* Social */}
            <div className="mt-6 flex gap-4">
              {[
                { icon: Instagram, label: "Instagram", href: "#" },
                { icon: Twitter, label: "Twitter/X", href: "#" },
                { icon: Youtube, label: "YouTube", href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-800 text-brand-300 transition-colors hover:bg-brand-700 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-brand-400 mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-brand-300 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="py-8 border-t border-brand-800">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-white">
                Join 12,000+ intentional humans
              </p>
              <p className="text-xs text-brand-400 mt-0.5">
                Science-backed wellness delivered to your inbox. No fluff.
              </p>
            </div>
            <form className="flex gap-2 w-full sm:w-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 sm:w-64 rounded-full border border-brand-700 bg-brand-900 px-4 py-2.5 text-sm text-white placeholder:text-brand-500 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/20"
              />
              <button
                type="submit"
                className="rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-400 whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="py-6 border-t border-brand-800 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <p className="text-xs text-brand-500">
            © {new Date().getFullYear()} GoodFibes, Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="text-xs text-brand-500 hover:text-brand-300 transition-colors"
                >
                  {item}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
