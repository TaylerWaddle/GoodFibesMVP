"use client";

import { useState } from "react";
import { Mail, MapPin, MessageCircle, Send, CheckCircle2, Instagram, Twitter } from "lucide-react";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    // Placeholder: integrate with Resend / SendGrid / Supabase Edge Function
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("success");
  }

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-brand-50/50 border-b border-brand-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 mb-3">
              Get in Touch
            </p>
            <h1 className="font-display text-4xl font-bold text-gray-900 lg:text-5xl">
              We&apos;re real humans.{" "}
              <span className="italic text-brand-600">We respond.</span>
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Questions about our formulas, wholesale partnerships, press
              inquiries, or just want to nerd out about gut health? We&apos;re here.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-3">
            {/* Contact info */}
            <div className="space-y-8">
              <h2 className="font-display text-2xl font-bold text-gray-900">
                How to reach us
              </h2>

              {[
                {
                  icon: Mail,
                  title: "Email",
                  detail: "hello@goodfibes.com",
                  sub: "We reply within 24 hours",
                  color: "bg-brand-50 text-brand-600",
                },
                {
                  icon: MessageCircle,
                  title: "Press & Partnerships",
                  detail: "press@goodfibes.com",
                  sub: "Media kits and wholesale inquiries",
                  color: "bg-gold-50 text-gold-600",
                },
                {
                  icon: MapPin,
                  title: "Headquarters",
                  detail: "Austin, Texas",
                  sub: "Shipped nationwide from our GMP facility",
                  color: "bg-earth-50 text-earth-600",
                },
              ].map(({ icon: Icon, title, detail, sub, color }) => (
                <div key={title} className="flex gap-4">
                  <div className={`inline-flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl ${color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{title}</p>
                    <p className="text-brand-700 font-medium text-sm">{detail}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
                  </div>
                </div>
              ))}

              {/* Social */}
              <div>
                <p className="font-semibold text-gray-900 mb-3">Follow us</p>
                <div className="flex gap-3">
                  {[
                    { icon: Instagram, label: "Instagram", href: "#" },
                    { icon: Twitter, label: "Twitter/X", href: "#" },
                  ].map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-500 hover:border-brand-300 hover:text-brand-600 transition-colors"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>

              {/* FAQ note */}
              <div className="rounded-2xl bg-brand-50 border border-brand-100 p-5">
                <p className="text-sm font-semibold text-brand-900 mb-1">
                  Looking for quick answers?
                </p>
                <p className="text-sm text-brand-700">
                  Check our FAQ page for common questions about shipping,
                  returns, ingredients, and subscriptions.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
                  <div className="h-16 w-16 rounded-full bg-brand-100 flex items-center justify-center mb-4">
                    <CheckCircle2 className="h-8 w-8 text-brand-600" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">
                    Message sent!
                  </h3>
                  <p className="text-gray-600 max-w-sm">
                    Thank you for reaching out. We&apos;ll get back to you within
                    24 hours.
                  </p>
                  <button
                    onClick={() => { setStatus("idle"); setForm({ name: "", email: "", subject: "", message: "" }); }}
                    className="btn-secondary mt-6"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">
                        Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com"
                        className="input-field"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Subject *
                    </label>
                    <select
                      id="subject"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="input-field"
                    >
                      <option value="">Select a topic</option>
                      <option value="order">Order inquiry</option>
                      <option value="product">Product question</option>
                      <option value="wholesale">Wholesale / B2B</option>
                      <option value="press">Press & media</option>
                      <option value="partnership">Partnership</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={6}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us what's on your mind..."
                      className="input-field resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="btn-primary w-full sm:w-auto text-base px-10 py-4 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    <Send className="h-5 w-5" />
                    {status === "loading" ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
