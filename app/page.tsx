import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Star, ChevronRight, Leaf, Zap, Shield, Brain } from "lucide-react";
import { getFeaturedProducts } from "@/lib/products";
import { ProductCard } from "@/components/products/ProductCard";

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 h-[600px] w-[600px] rounded-full bg-brand-100/40 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-gold-100/30 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
            {/* Left */}
            <div className="animate-slide-up">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-50 border border-brand-200 px-4 py-1.5">
                <Leaf className="h-3.5 w-3.5 text-brand-600" />
                <span className="text-xs font-semibold text-brand-700 tracking-wide uppercase">
                  Science-backed wellness
                </span>
              </div>

              <h1 className="font-display text-5xl font-bold leading-[1.1] text-gray-900 lg:text-6xl xl:text-7xl">
                Your gut knows{" "}
                <span className="text-gradient italic">
                  what your brain
                </span>{" "}
                hasn&apos;t caught up to.
              </h1>

              <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-lg">
                GoodFibes is a line of premium adaptogenic drink powders
                formulated at the intersection of ancestral wisdom and modern
                nutritional science. One scoop. Every day. Feel the difference.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/products" className="btn-primary text-base px-8 py-4">
                  Shop All Products
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link href="/science" className="btn-secondary text-base px-8 py-4">
                  The Science
                </Link>
              </div>

              {/* Social proof */}
              <div className="mt-10 flex items-center gap-6">
                <div className="flex -space-x-2">
                  {[
                    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=48&q=80",
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=48&q=80",
                    "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=48&q=80",
                    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=48&q=80",
                  ].map((src, i) => (
                    <Image
                      key={i}
                      src={src}
                      alt="Customer"
                      width={36}
                      height={36}
                      className="h-9 w-9 rounded-full border-2 border-white object-cover"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                    ))}
                    <span className="ml-1 text-sm font-semibold text-gray-900">4.9</span>
                  </div>
                  <p className="text-xs text-gray-500">from 1,200+ reviews</p>
                </div>
              </div>
            </div>

            {/* Right — hero image */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-200/40 to-gold-200/30 rounded-3xl transform rotate-3" />
                <Image
                  src="https://images.unsplash.com/photo-1612197527762-8cfb4b634a86?w=800&q=80"
                  alt="GoodFibes Original"
                  width={480}
                  height={560}
                  className="relative rounded-3xl object-cover shadow-2xl shadow-brand-100"
                  priority
                />
                {/* Floating badges */}
                <div className="absolute -left-8 top-1/4 rounded-2xl bg-white px-4 py-3 shadow-xl border border-gray-100">
                  <p className="text-xs text-gray-500 mb-1">Daily ritual</p>
                  <p className="text-sm font-bold text-gray-900">1 scoop = everything</p>
                </div>
                <div className="absolute -right-6 bottom-1/4 rounded-2xl bg-brand-600 px-4 py-3 shadow-xl text-white">
                  <p className="text-xs text-brand-200">Trusted by</p>
                  <p className="text-lg font-bold">12,000+</p>
                  <p className="text-xs text-brand-200">biohackers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-y border-gray-100 bg-gray-50 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-8 lg:gap-16">
            {[
              "NSF Certified Ingredients",
              "Third-Party Lab Tested",
              "100% Plant-Based",
              "No Artificial Fillers",
              "GMP Certified Facility",
              "30-Day Money Back",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle2 className="h-4 w-4 text-brand-500 flex-shrink-0" />
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="text-center mb-14">
            <h2 className="font-display text-4xl font-bold text-gray-900 lg:text-5xl">
              Whole-body wellness.{" "}
              <span className="italic text-brand-600">Intentionally designed.</span>
            </h2>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
              Every GoodFibes formula targets a specific axis of health with
              clinical-grade ingredients at research-validated doses.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Leaf,
                color: "bg-brand-50 text-brand-600",
                title: "Gut Microbiome",
                desc: "Prebiotic fiber and adaptogenic mushrooms rebuild and diversify the ecosystem that governs your immune system and mood.",
              },
              {
                icon: Brain,
                color: "bg-purple-50 text-purple-600",
                title: "Cognitive Clarity",
                desc: "Lion's Mane and Cordyceps stimulate NGF synthesis and ATP production for sustained, crash-free mental performance.",
              },
              {
                icon: Shield,
                color: "bg-gold-50 text-gold-600",
                title: "Stress Resilience",
                desc: "Clinically dosed adaptogens physically lower cortisol and modulate the HPA axis — your stress-response system.",
              },
              {
                icon: Zap,
                color: "bg-earth-50 text-earth-600",
                title: "Metabolic Energy",
                desc: "Clean, mitochondria-level energy from Cordyceps and B-vitamins. No stimulants. No crash. No dependency.",
              },
            ].map(({ icon: Icon, color, title, desc }) => (
              <div key={title} className="relative p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-md transition-shadow">
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${color} mb-4`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-semibold text-gray-900 mb-2">
                  {title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="section-padding bg-brand-50/50">
        <div className="container-wide">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 mb-2">
                Our Formulas
              </p>
              <h2 className="font-display text-4xl font-bold text-gray-900 lg:text-5xl">
                Built for results.<br />
                <span className="italic">Backed by science.</span>
              </h2>
            </div>
            <Link
              href="/products"
              className="hidden sm:flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
            >
              View all
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link href="/products" className="btn-secondary">
              View all products
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section-padding bg-brand-950 text-white">
        <div className="container-tight text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400 mb-4">
            The Protocol
          </p>
          <h2 className="font-display text-4xl font-bold lg:text-5xl">
            One scoop.<br />
            <span className="italic text-brand-400">Every morning.</span><br />
            Everything changes.
          </h2>
          <p className="mt-6 text-brand-300 text-lg leading-relaxed max-w-xl mx-auto">
            The GoodFibes ritual is designed for consistency. Pick your formula,
            mix with water, make it your anchor habit. In 30 days you&apos;ll wonder
            how you functioned without it.
          </p>

          <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                step: "01",
                title: "Choose your formula",
                desc: "Match your primary wellness goal: gut health, focus, calm, or metabolic energy.",
              },
              {
                step: "02",
                title: "Mix & drink daily",
                desc: "One scoop in 10–12 oz water. Morning for focus formulas, evening for calm. Repeat.",
              },
              {
                step: "03",
                title: "Feel the compounding",
                desc: "Week 2: more energy. Week 4: clearer mind. Week 8: the version of you that was always there.",
              },
            ].map(({ step, title, desc }) => (
              <div
                key={step}
                className="relative rounded-2xl bg-brand-900 border border-brand-800 p-6 text-left"
              >
                <span className="font-display text-5xl font-bold text-brand-700 leading-none">
                  {step}
                </span>
                <h3 className="font-display text-lg font-semibold text-white mt-3 mb-2">
                  {title}
                </h3>
                <p className="text-sm text-brand-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <Link href="/products" className="btn-gold mt-12 text-base px-10 py-4 inline-flex">
            Start Your Ritual
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold text-gray-900">
              What the community says
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "Maya R.",
                role: "UX Designer, San Francisco",
                avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&q=80",
                quote:
                  "I've tried every greens powder on the market. GoodFibes is the first one where I actually feel a difference — less bloated, clearer in the afternoons, sleeping deeper. The simplicity of the formula is what hooked me.",
                product: "GoodFibes Original",
                stars: 5,
              },
              {
                name: "Jordan T.",
                role: "Software Engineer, Austin",
                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&q=80",
                quote:
                  "Focus Blend at 8am is now non-negotiable. I stack it with my GoodFibes Original and the cognitive clarity by 9am is genuinely unreal. No caffeine crash. Just clean, dialed-in focus for 4+ hours.",
                product: "Focus Blend",
                stars: 5,
              },
              {
                name: "Priya S.",
                role: "Entrepreneur, New York",
                avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=64&q=80",
                quote:
                  "I was skeptical of adaptogens until I tried Calm Blend for 3 weeks. My Oura ring's recovery scores went from low 70s to high 80s. My nervous system feels genuinely calmer. The science behind it checks out.",
                product: "Calm Blend",
                stars: 5,
              },
            ].map(({ name, role, avatar, quote, product, stars }) => (
              <div key={name} className="card p-6 flex flex-col">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(stars)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed flex-1 italic">
                  &ldquo;{quote}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-gray-100 pt-4">
                  <Image
                    src={avatar}
                    alt={name}
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{name}</p>
                    <p className="text-xs text-gray-500">{role}</p>
                  </div>
                  <span className="ml-auto badge-green text-xs">{product}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="section-padding bg-gradient-to-br from-brand-600 to-brand-800 text-white">
        <div className="container-tight text-center">
          <h2 className="font-display text-4xl font-bold lg:text-5xl">
            Ready to feel the difference?
          </h2>
          <p className="mt-4 text-lg text-brand-200 max-w-xl mx-auto">
            Join 12,000+ biohackers and wellness enthusiasts who made GoodFibes
            their daily ritual. 30-day money-back guarantee.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="btn-gold text-base px-10 py-4"
            >
              Shop Now
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/science"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/30 px-10 py-4 text-base font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Read the Science
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
