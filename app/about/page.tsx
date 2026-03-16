import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Microscope, Sprout, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "GoodFibes was built on a simple belief: that most people are operating at a fraction of their biological potential — and the solution begins in the gut.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-brand-950 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-400 mb-4">
                Our Story
              </p>
              <h1 className="font-display text-5xl font-bold lg:text-6xl leading-tight">
                Rooted in nature.{" "}
                <span className="italic text-brand-400">
                  Proven by science.
                </span>
              </h1>
              <p className="mt-6 text-lg text-brand-200 leading-relaxed">
                GoodFibes was built on a simple belief: most people are
                operating at a fraction of their biological potential — and the
                solution begins in the gut.
              </p>
            </div>
            <div className="relative h-80 lg:h-96 rounded-3xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80"
                alt="GoodFibes founders"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Origin story */}
      <section className="section-padding bg-white">
        <div className="container-tight">
          <div className="prose-custom">
            <h2 className="font-display text-3xl font-bold text-gray-900 mb-6">
              Why we built this
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg mb-6">
              GoodFibes started as a personal experiment. Our founder — a
              former bioinformatics researcher turned burnt-out startup founder
              — hit a wall. The productivity hacks weren&apos;t working. The
              supplements were marketing dressed as science. The &ldquo;wellness&rdquo;
              industry was selling aesthetics, not outcomes.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              After diving deep into gut microbiome research, neuroplasticity
              science, and adaptogenic medicine, the pattern became undeniable:
              the root of almost every systemic health complaint — brain fog,
              anxiety, fatigue, poor sleep, immune dysfunction — traced back to
              two things: a depleted gut ecosystem and a chronically dysregulated
              stress response.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              The existing solutions were either too clinical, too tasty-but-
              ineffective, or too expensive. So we built GoodFibes: formulas
              that could sit proudly at the intersection of ancestral wisdom and
              modern evidence-based nutrition — without compromising on either.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Every ingredient is chosen for its clinically validated mechanism
              of action. Every dose is calibrated to match or exceed what the
              research supports. Every formula is third-party tested for purity
              and potency. No proprietary blends. No hidden doses. No
              compromises.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-brand-50/50">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold text-gray-900">
              What we stand for
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Microscope,
                color: "bg-brand-50 text-brand-600",
                title: "Science First",
                desc: "Every ingredient is backed by peer-reviewed research. We cite our sources. We dose at therapeutic levels. No marketing science.",
              },
              {
                icon: Sprout,
                color: "bg-gold-50 text-gold-600",
                title: "Intentional Sourcing",
                desc: "Certified organic where it matters. Non-GMO. Sustainably harvested. Full supply chain transparency with every batch.",
              },
              {
                icon: Heart,
                color: "bg-earth-50 text-earth-600",
                title: "Honest Formulation",
                desc: "No proprietary blends. Every ingredient and every dose is disclosed on the label. If you can't verify it, we don't sell it.",
              },
              {
                icon: Users,
                color: "bg-purple-50 text-purple-600",
                title: "Community-Led",
                desc: "Our research roadmap is shaped by our community. If our customers want us to study something, we study it. Wellness for the many, not the few.",
              },
            ].map(({ icon: Icon, color, title, desc }) => (
              <div key={title} className="rounded-2xl bg-white border border-gray-100 p-6 hover:shadow-md transition-shadow">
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

      {/* Team */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold text-gray-900">
              The formulation team
            </h2>
            <p className="mt-4 text-gray-500 max-w-xl mx-auto">
              PhDs, functional medicine physicians, and registered dietitians
              — united by a belief that food-first medicine works.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                name: "Dr. Sarah Chen",
                role: "Lead Formulator, Nutritional Biochemist",
                bio: "PhD in Nutritional Biochemistry, Stanford. 10 years studying prebiotic fiber and gut-brain axis signaling.",
                image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80",
              },
              {
                name: "Dr. Priya Nair, MD",
                role: "Medical Advisor, Functional Medicine",
                bio: "Board-certified physician specializing in functional and integrative medicine. Clinical practice in NYC.",
                image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80",
              },
              {
                name: "Marcus Webb",
                role: "Integrative Health Researcher",
                bio: "MSc Integrative Health, UCSF. Specializes in adaptogenic mushroom bioavailability and extraction methodology.",
                image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
              },
              {
                name: "James Okafor",
                role: "Microbiome Researcher",
                bio: "MSc Microbiology, MIT. Former research scientist at the American Gut Project. Expert in prebiotic-probiotic synergy.",
                image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
              },
            ].map(({ name, role, bio, image }) => (
              <div key={name} className="text-center">
                <div className="relative h-48 w-48 mx-auto mb-4 rounded-2xl overflow-hidden">
                  <Image src={image} alt={name} fill className="object-cover" />
                </div>
                <h3 className="font-display text-lg font-semibold text-gray-900">
                  {name}
                </h3>
                <p className="text-sm font-medium text-brand-600 mt-0.5">{role}</p>
                <p className="text-sm text-gray-500 mt-2 leading-relaxed">{bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-brand-950 text-white">
        <div className="container-wide">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {[
              { value: "12,000+", label: "Customers worldwide" },
              { value: "4.9★", label: "Average product rating" },
              { value: "47", label: "Peer-reviewed studies cited" },
              { value: "100%", label: "Third-party tested batches" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="font-display text-4xl font-bold text-brand-400 lg:text-5xl">
                  {value}
                </p>
                <p className="mt-2 text-sm text-brand-300">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white text-center">
        <div className="container-tight">
          <h2 className="font-display text-4xl font-bold text-gray-900">
            Join us on the mission.
          </h2>
          <p className="mt-4 text-gray-600 text-lg max-w-xl mx-auto">
            Intentional living isn&apos;t a destination. It&apos;s a daily practice.
            One scoop is all it takes to start.
          </p>
          <Link href="/products" className="btn-primary mt-8 text-base px-10 py-4 inline-flex">
            Explore the Formulas
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
