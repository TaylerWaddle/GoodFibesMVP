import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, ChevronRight, ArrowLeft, Tag } from "lucide-react";
import { getPostBySlug, blogPosts } from "@/lib/blog";
import { getProductBySlug } from "@/lib/products";
import { formatDate } from "@/lib/utils";
import { ProductCard } from "@/components/products/ProductCard";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      images: [{ url: post.image, width: 800, height: 450, alt: post.title }],
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const relatedProduct = post.relatedProduct
    ? getProductBySlug(post.relatedProduct)
    : null;

  // Convert markdown-style content to simple paragraphs / headings
  const paragraphs = post.content
    .trim()
    .split("\n")
    .filter((line) => line.trim().length > 0);

  return (
    <>
      {/* Breadcrumb */}
      <div className="pt-24 pb-0 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-brand-600 transition-colors">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/blog" className="hover:text-brand-600 transition-colors">Knowledge Hub</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-gray-900 font-medium truncate max-w-xs">{post.title}</span>
        </nav>
      </div>

      {/* Hero */}
      <section className="section-padding pt-8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="badge-green text-sm">{post.category}</span>
            <div className="flex items-center gap-1 text-sm text-gray-400">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </div>
            <span className="text-sm text-gray-400">{formatDate(post.date)}</span>
          </div>

          <h1 className="font-display text-4xl font-bold text-gray-900 lg:text-5xl leading-tight">
            {post.title}
          </h1>

          <p className="mt-4 text-xl text-gray-600 leading-relaxed">
            {post.excerpt}
          </p>

          {/* Author */}
          <div className="mt-8 flex items-center gap-4 pb-8 border-b border-gray-100">
            <div className="h-12 w-12 rounded-full bg-brand-100 flex items-center justify-center">
              <span className="font-display font-bold text-brand-700 text-lg">
                {post.author[0]}
              </span>
            </div>
            <div>
              <p className="font-semibold text-gray-900">{post.author}</p>
              <p className="text-sm text-gray-500">{post.authorRole}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Cover image */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 mb-12">
        <div className="relative h-72 sm:h-96 rounded-3xl overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 896px"
          />
        </div>
      </div>

      {/* Content */}
      <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="prose prose-gray max-w-none prose-headings:font-display prose-headings:font-bold prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3 prose-p:text-gray-600 prose-p:leading-relaxed prose-p:text-base prose-li:text-gray-600 prose-li:leading-relaxed prose-strong:text-gray-900 prose-ul:space-y-1">
          {paragraphs.map((line, i) => {
            if (line.startsWith("## ")) {
              return (
                <h2 key={i} className="font-display text-3xl font-bold text-gray-900 mt-12 mb-4">
                  {line.replace("## ", "")}
                </h2>
              );
            }
            if (line.startsWith("### ")) {
              return (
                <h3 key={i} className="font-display text-xl font-bold text-gray-900 mt-8 mb-3">
                  {line.replace("### ", "")}
                </h3>
              );
            }
            if (line.startsWith("**") && line.endsWith("**")) {
              return (
                <p key={i} className="font-semibold text-gray-900">
                  {line.replace(/\*\*/g, "")}
                </p>
              );
            }
            if (line.startsWith("- ")) {
              return (
                <li key={i} className="text-gray-600 leading-relaxed ml-4">
                  {line.replace("- ", "")}
                </li>
              );
            }
            if (line.match(/^\d+\.\s/)) {
              return (
                <li key={i} className="text-gray-600 leading-relaxed ml-4">
                  {line.replace(/^\d+\.\s/, "")}
                </li>
              );
            }
            return (
              <p key={i} className="text-gray-600 leading-relaxed text-base">
                {line}
              </p>
            );
          })}
        </div>

        {/* Tags */}
        <div className="mt-12 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span key={tag} className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-sm text-gray-600">
              <Tag className="h-3 w-3" />
              {tag}
            </span>
          ))}
        </div>

        {/* Back link */}
        <div className="mt-12 border-t border-gray-100 pt-8">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to Knowledge Hub
          </Link>
        </div>
      </article>

      {/* Related product */}
      {relatedProduct && (
        <section className="section-padding bg-brand-50/50 border-t border-brand-100">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">
              Featured in this article
            </h2>
            <p className="text-gray-500 mb-8">
              The formula designed around the science discussed above.
            </p>
            <div className="max-w-sm">
              <ProductCard product={relatedProduct} />
            </div>
          </div>
        </section>
      )}
    </>
  );
}
