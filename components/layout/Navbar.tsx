"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Leaf, ShoppingBag } from "lucide-react";

const navLinks = [
  { href: "/products", label: "Products" },
  { href: "/science", label: "Science" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Knowledge Hub" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 transition-transform group-hover:scale-105">
            <Leaf className="h-4 w-4 text-white" />
          </div>
          <span className="font-display text-xl font-bold text-gray-900 tracking-tight">
            Good<span className="text-brand-600">Fibes</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-medium text-gray-600 hover:text-brand-700 transition-colors"
          >
            Sign in
          </Link>
          <Link href="/products" className="btn-primary text-sm px-5 py-2.5">
            <ShoppingBag className="h-4 w-4" />
            Shop Now
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden rounded-full p-2 text-gray-600 hover:bg-gray-100 transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 pb-6 pt-2 shadow-lg">
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-gray-700 hover:bg-brand-50 hover:text-brand-700 transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2 border-t border-gray-100 pt-4">
            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="btn-secondary text-sm"
            >
              Sign in
            </Link>
            <Link
              href="/products"
              onClick={() => setIsOpen(false)}
              className="btn-primary text-sm"
            >
              Shop Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
