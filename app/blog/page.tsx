import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowRight, Tag } from "lucide-react";
import { blogPosts } from "@/lib/blog";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Knowledge Hub",
  description:
    "Science-backed articles on gut health, cognitive performance, stress, and intentional living from the GoodFibes research team.",
};

export default function BlogPage() {
  const categories = Array.from(new Set(blogPosts.map((p) => p.category)));
  const featured = blogPosts[0];
  const rest = blogPosts.slice(1);

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-brand-50/50 border-b border-brand-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 mb-3">
              Knowledge Hub
            </p>
            <h1 className="font-display text-4xl font-bold text-gray-900 lg:text-5xl">
              Understand the science.{" "}
              <span className="italic text-brand-600">Own your health.</span>
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Deep dives into gut health, neuroscience, adaptogenic medicine,
              and intentional living — written by researchers, not marketers.
            </p>
          </div>

          {/* Category filters */}
          <div className="mt-8 flex flex-wrap gap-2">
            <button className="badge bg-brand-600 text-white px-4 py-1.5 text-sm font-medium">
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                className="badge bg-white border border-gray-200 text-gray-600 hover:border-brand-300 hover:text-brand-700 px-4 py-1.5 text-sm font-medium transition-colors"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Featured post */}
          <div className="mb-16">
            <Link href={`/blog/${featured.slug}`} className="group grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center rounded-3xl overflow-hidden border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow p-0">
              <div className="relative h-72 lg:h-full min-h-[320px] overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="badge-green text-xs">{featured.category}</span>
                  <span className="badge bg-gold-100 text-gold-700 text-xs">Featured</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-gray-900 group-hover:text-brand-700 transition-colors lg:text-3xl leading-tight">
                  {featured.title}
                </h2>
                <p className="mt-3 text-gray-600 leading-relaxed">
                  {featured.excerpt}
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <Image
                    src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=48&q=80"
                    alt={featured.author}
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{featured.author}</p>
                    <p className="text-xs text-gray-500">{featured.authorRole}</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1 text-xs text-gray-400">
                    <Clock className="h-3.5 w-3.5" />
                    {featured.readTime}
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-brand-600 font-medium text-sm group-hover:gap-3 transition-all">
                  Read more
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          </div>

          {/* Post grid */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="group card flex flex-col overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="badge bg-white/90 text-gray-700 text-xs backdrop-blur">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold text-gray-900 group-hover:text-brand-700 transition-colors leading-tight">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500 leading-relaxed line-clamp-3 flex-1">
                    {post.excerpt}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="inline-flex items-center gap-1 text-[10px] text-gray-400 bg-gray-50 rounded-full px-2 py-0.5">
                        <Tag className="h-2.5 w-2.5" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                    <div>
                      <p className="text-xs font-medium text-gray-700">{post.author}</p>
                      <p className="text-xs text-gray-400">{formatDate(post.date)}</p>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-400">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section-padding bg-brand-50 border-t border-brand-100">
        <div className="container-tight text-center">
          <h2 className="font-display text-3xl font-bold text-gray-900">
            New research, every week.
          </h2>
          <p className="mt-3 text-gray-600">
            Subscribe to The GoodFibes Brief — a weekly digest of wellness
            science, product updates, and intentional living insights.
          </p>
          <form className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="input-field flex-1"
            />
            <button type="submit" className="btn-primary whitespace-nowrap">
              Subscribe
            </button>
          </form>
          <p className="mt-3 text-xs text-gray-400">
            No spam. Unsubscribe anytime. 12,000+ readers.
          </p>
        </div>
      </section>
    </>
  );
}
