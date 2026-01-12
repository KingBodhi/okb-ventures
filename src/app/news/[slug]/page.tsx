import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getPublishedPosts, ensureSeedPosts } from "@/lib/blog";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  ensureSeedPosts();
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.subtitle || `Read ${post.title} on OKB Ventures`,
    openGraph: {
      title: post.title,
      description: post.subtitle || `Read ${post.title} on OKB Ventures`,
      type: "article",
      publishedTime: post.date,
      images: post.image ? [post.image] : undefined,
    },
  };
}

export async function generateStaticParams() {
  ensureSeedPosts();
  const posts = getPublishedPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function NewsPostPage({ params }: PageProps) {
  const { slug } = await params;
  ensureSeedPosts();
  const post = getPostBySlug(slug);

  if (!post || post.status !== "published") {
    notFound();
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center bg-[var(--dark-bg)]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-24">
          <Link
            href="/news"
            className="text-[var(--gold)] tracking-[0.3em] uppercase text-sm mb-6 inline-block hover:text-[var(--gold-light)] transition-colors animate-fade-in"
          >
            ← Back to News
          </Link>
          <h1 className="font-cinzel text-white text-3xl md:text-5xl tracking-[0.05em] mb-6 animate-fade-in animate-delay-100">
            {post.title}
          </h1>
          <div className="w-16 h-0.5 bg-[var(--gold)] mx-auto mb-6 animate-fade-in animate-delay-200" />
          <div className="flex items-center justify-center gap-4 text-sm text-gray-400 animate-fade-in animate-delay-200">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            {post.category && (
              <>
                <span>•</span>
                <span className="text-[var(--gold-light)]">{post.category}</span>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Featured Image */}
      {post.image && (
        <section className="px-6 -mt-8 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="aspect-video bg-[var(--muted)] rounded-lg overflow-hidden shadow-lg">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      )}

      {/* Post Content */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <article className="prose prose-lg max-w-none">
            <div
              className="text-[var(--muted-foreground)] leading-relaxed space-y-6"
              dangerouslySetInnerHTML={{
                __html: (post.content || "")
                  .split("\n\n")
                  .map((p) => `<p>${p}</p>`)
                  .join(""),
              }}
            />
          </article>

          {/* Share */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <p className="text-sm text-[var(--muted-foreground)] mb-3">Share this article:</p>
            <div className="flex gap-3">
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(`https://okbventures.com/news/${post.slug}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-gray-200 flex items-center justify-center text-[var(--muted-foreground)] hover:text-[var(--gold)] hover:border-[var(--gold)] transition-colors text-sm"
              >
                𝕏
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://okbventures.com/news/${post.slug}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-gray-200 flex items-center justify-center text-[var(--muted-foreground)] hover:text-[var(--gold)] hover:border-[var(--gold)] transition-colors text-sm"
              >
                in
              </a>
            </div>
          </div>

          {/* Back Link */}
          <div className="mt-12 text-center">
            <Link
              href="/news"
              className="text-[var(--gold)] hover:text-[var(--gold-dark)] transition-colors"
            >
              ← View All News
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-[var(--muted)]">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="font-cinzel text-xl tracking-[0.1em] uppercase mb-4">
            Interested in What We&apos;re Building?
          </h3>
          <p className="text-[var(--muted-foreground)] mb-6">
            Learn more about our investment thesis or get in touch.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/thesis" className="btn-outline">
              Read Our Thesis
            </Link>
            <Link href="/contact" className="btn-primary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
