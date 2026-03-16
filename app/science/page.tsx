import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, FlaskConical, Microscope, Leaf, Brain, Shield, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "The Science",
  description:
    "Every GoodFibes formula is backed by peer-reviewed research. Here's the evidence behind our ingredients, doses, and mechanisms of action.",
};

const researchAreas = [
  {
    icon: Leaf,
    color: "bg-brand-50 text-brand-600 ring-brand-100",
    title: "Gut Microbiome Science",
    summary:
      "The gut microbiome — 38 trillion microorganisms — is the single most impactful leverage point in human health. Prebiotic fiber is its primary fuel.",
    mechanisms: [
      "Prebiotic fiber selectively feeds Bifidobacterium and Lactobacillus — the most protective genera in human gut ecology",
      "Short-chain fatty acids (SCFAs) produced by fermentation are the primary fuel for colonocytes and key modulators of systemic inflammation",
      "Microbiome diversity — measured by the number of distinct species — is the strongest predictor of gut health, immunity, and longevity",
      "Turkey Tail mushroom (PSK/PSP polysaccharides) directly modulates gut-associated immune tissue",
    ],
    keyStudies: [
      "Wastyk et al. (2021) — High-fiber diet increases microbiome diversity by 15% in 10 weeks (Cell)",
      "Sonnenburg et al. (2022) — Dietary fiber directly prevents inflammaging through SCFA production",
      "Wiertsema et al. (2021) — Gut microbiome bidirectional modulation of the immune system (Nutrients)",
    ],
    products: ["GoodFibes Original", "Gut + Energy Mix"],
  },
  {
    icon: Brain,
    color: "bg-purple-50 text-purple-600 ring-purple-100",
    title: "Cognitive Performance & Neuroplasticity",
    summary:
      "Lion's Mane is the only edible mushroom known to stimulate Nerve Growth Factor (NGF) synthesis — the protein responsible for neuron survival and neuroplasticity.",
    mechanisms: [
      "Hericenones (fruiting body) and erinacines (mycelium) cross the blood-brain barrier and upregulate endogenous NGF production",
      "NGF supports the hippocampus — the brain's primary center for memory consolidation and learning",
      "Cordyceps increases ATP synthesis in neural mitochondria, providing clean cellular energy to neurons",
      "L-Theanine promotes alpha-wave generation in the prefrontal cortex — the 'calm alertness' state optimal for deep work",
    ],
    keyStudies: [
      "Mori et al. (2009) — Lion's Mane improved cognitive function scores in mild cognitive impairment (Phytotherapy Research)",
      "Nagano et al. (2010) — Lion's Mane reduced anxiety and depression scores in a 4-week trial (Biomedical Research)",
      "Chen et al. (2010) — Cordyceps improved VO2 max and time-to-exhaustion in RCT (Journal of Dietary Supplements)",
    ],
    products: ["Focus Blend"],
  },
  {
    icon: Shield,
    color: "bg-gold-50 text-gold-600 ring-gold-100",
    title: "Stress Physiology & HPA Axis Modulation",
    summary:
      "Chronic cortisol elevation — the signature of modern chronic stress — measurably degrades the hippocampus, immune system, gut lining, and sleep architecture.",
    mechanisms: [
      "Ashwagandha withanolides interact directly with the HPA axis to reduce cortisol production at the adrenal level",
      "KSM-66® (full-spectrum root extract) delivers standardized withanolide content validated across multiple RCTs",
      "Reishi modulates the autonomic nervous system toward parasympathetic dominance (rest-and-digest) via triterpene compounds",
      "Magnesium Glycinate supports GABA receptor function — the primary inhibitory neurotransmitter that creates calm",
    ],
    keyStudies: [
      "Chandrasekhar et al. (2012) — KSM-66® reduced serum cortisol by 27.9% at 600mg/day over 60 days (IJPM)",
      "Langade et al. (2019) — Ashwagandha improved sleep efficiency from 75% to 83% in RCT",
      "Tang et al. (2021) — Reishi triterpenes significantly reduced self-reported anxiety and fatigue in 8-week trial",
    ],
    products: ["Calm Blend"],
  },
  {
    icon: Zap,
    color: "bg-earth-50 text-earth-600 ring-earth-100",
    title: "Mitochondrial Energy & Metabolism",
    summary:
      "Real energy doesn't come from stimulants — it comes from optimized mitochondrial function, the ATP production machinery inside every cell.",
    mechanisms: [
      "Cordycepin (from Cordyceps) mimics adenosine and interacts with mitochondrial receptors to increase ATP output",
      "VO2 max improvement via Cordyceps represents a fundamental increase in oxygen utilization efficiency at the cellular level",
      "Methylcobalamin (B12) is essential for the methylation cycle and neurological energy metabolism",
      "Maca root black variety supports hormone optimization, particularly relevant to energy, mood, and motivation in women",
    ],
    keyStudies: [
      "Yi et al. (2004) — Cordyceps increased VO2 max by 7% and VT by 11% in 12-week RCT",
      "Rossi et al. (2014) — Cordyceps reduced blood lactate accumulation during high-intensity exercise",
      "Brooks (2018) — Mitochondrial biogenesis upregulation via Cordyceps polysaccharides (Nutrients)",
    ],
    products: ["Focus Blend", "Gut + Energy Mix"],
  },
];

export default function SciencePage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-gray-900 to-brand-950 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-800/50 border border-brand-700 px-4 py-2 mb-6">
            <FlaskConical className="h-4 w-4 text-brand-400" />
            <span className="text-sm font-medium text-brand-300">
              Evidence-Based Formulation
            </span>
          </div>
          <h1 className="font-display text-5xl font-bold lg:text-6xl leading-tight">
            We don&apos;t do{" "}
            <span className="italic text-brand-400">marketing science.</span>
          </h1>
          <p className="mt-6 text-xl text-brand-200 max-w-3xl mx-auto leading-relaxed">
            Every GoodFibes ingredient is chosen for its peer-reviewed mechanism
            of action. Every dose matches or exceeds the levels studied in
            clinical trials. Here&apos;s the evidence.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 max-w-3xl mx-auto">
            {[
              { value: "47", label: "Studies cited" },
              { value: "8", label: "Randomized controlled trials" },
              { value: "12", label: "Active ingredients" },
              { value: "100%", label: "Disclosed dosing" },
            ].map(({ value, label }) => (
              <div key={label} className="rounded-2xl bg-brand-900/60 border border-brand-800 p-4">
                <p className="font-display text-3xl font-bold text-brand-400">{value}</p>
                <p className="text-xs text-brand-300 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research areas */}
      <section className="section-padding bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-display text-4xl font-bold text-gray-900">
              Four pillars of formulation
            </h2>
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
              Each GoodFibes formula targets a distinct physiological system.
              Here&apos;s the science behind each.
            </p>
          </div>

          <div className="space-y-16">
            {researchAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <div
                  key={area.title}
                  className={`grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className={`inline-flex items-center gap-3 rounded-2xl ${area.color} ring-1 px-4 py-2 mb-4`}>
                      <Icon className="h-5 w-5" />
                      <span className="text-sm font-semibold">{area.title}</span>
                    </div>
                    <h3 className="font-display text-3xl font-bold text-gray-900 mb-4">
                      {area.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {area.summary}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {area.products.map((p) => (
                        <span key={p} className="badge-green text-xs">{p}</span>
                      ))}
                    </div>
                  </div>

                  <div className={`space-y-4 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                    {/* Mechanisms */}
                    <div className="rounded-2xl border border-gray-100 bg-gray-50 p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <Microscope className="h-4 w-4 text-gray-500" />
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500">
                          Mechanisms of Action
                        </h4>
                      </div>
                      <ul className="space-y-2">
                        {area.mechanisms.map((m) => (
                          <li key={m} className="flex items-start gap-2 text-sm text-gray-700">
                            <span className="text-brand-500 font-bold mt-0.5">→</span>
                            <span>{m}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Studies */}
                    <div className="rounded-2xl border border-brand-100 bg-brand-50 p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <BookOpen className="h-4 w-4 text-brand-600" />
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-700">
                          Key Studies
                        </h4>
                      </div>
                      <ul className="space-y-2">
                        {area.keyStudies.map((s) => (
                          <li key={s} className="text-xs text-brand-800 leading-relaxed border-l-2 border-brand-300 pl-3">
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Third-party testing */}
      <section className="section-padding bg-brand-950 text-white">
        <div className="container-wide text-center">
          <h2 className="font-display text-4xl font-bold mb-6">
            Trust through transparency
          </h2>
          <p className="text-brand-200 text-lg max-w-2xl mx-auto mb-12">
            Every batch of GoodFibes is tested by an independent third-party
            laboratory for identity, purity, potency, and contaminants before it
            reaches you.
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "🔬", title: "Identity Verification", desc: "DNA and HPLC testing confirms every ingredient is exactly what the label says" },
              { icon: "✅", title: "Potency Testing", desc: "Active compound levels are verified to match the label dose within ±10%" },
              { icon: "🚫", title: "Contaminant Screening", desc: "Heavy metals, pesticides, microbiological contamination — all tested and cleared" },
              { icon: "📋", title: "Full COA Available", desc: "Certificate of Analysis for every batch is available on request — no exceptions" },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="rounded-2xl bg-brand-900 border border-brand-800 p-6 text-left">
                <div className="text-3xl mb-3">{icon}</div>
                <h3 className="font-display text-lg font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm text-brand-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <Link href="/products" className="btn-gold mt-12 text-base px-10 py-4 inline-flex">
            Shop with Confidence
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
