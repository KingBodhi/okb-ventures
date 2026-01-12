import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedPosts, ensureSeedPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "News",
  description: "Latest news, insights, and updates from OKB Ventures.",
};

export default function NewsPage() {
  ensureSeedPosts();
  const posts = getPublishedPosts();

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center bg-[var(--dark-bg)]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-24">
          <p className="text-[var(--gold)] tracking-[0.3em] uppercase text-sm mb-6 animate-fade-in">
            Insights & Updates
          </p>
          <h1 className="font-cinzel text-white text-4xl md:text-6xl tracking-[0.1em] uppercase mb-6 animate-fade-in animate-delay-100">
            News
          </h1>
          <div className="w-16 h-0.5 bg-[var(--gold)] mx-auto mb-8 animate-fade-in animate-delay-200" />
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto animate-fade-in animate-delay-200">
            Thoughts on investing, company building, and the future of Oklahoma.
          </p>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          {posts.length > 0 ? (
            <div className="space-y-12">
              {posts.map((post, index) => (
                <article key={post.slug} className="group">
                  {index > 0 && <div className="w-full h-px bg-gray-200 mb-12" />}

                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Featured Image placeholder */}
                    {post.image && (
                      <div className="md:w-1/3 aspect-video bg-[var(--muted)] rounded overflow-hidden flex-shrink-0">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    <div className="flex-1">
                      <div className="flex items-center gap-4 text-sm text-[var(--muted-foreground)] mb-3">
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
                            <span className="text-[var(--gold)]">{post.category}</span>
                          </>
                        )}
                      </div>

                      <Link href={`/news/${post.slug}`}>
                        <h2 className="font-cinzel text-2xl tracking-[0.05em] mb-3 group-hover:text-[var(--gold)] transition-colors">
                          {post.title}
                        </h2>
                      </Link>

                      {post.subtitle && (
                        <p className="text-[var(--muted-foreground)] leading-relaxed mb-4 line-clamp-3">
                          {post.subtitle}
                        </p>
                      )}

                      <Link
                        href={`/news/${post.slug}`}
                        className="text-[var(--gold)] hover:text-[var(--gold-dark)] transition-colors text-sm font-medium"
                      >
                        Read More →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-[var(--muted-foreground)] mb-4">
                No posts yet. Check back soon for updates.
              </p>
              <Link href="/" className="text-[var(--gold)] hover:text-[var(--gold-dark)] transition-colors">
                ← Back to Home
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 px-6 bg-[var(--muted)]">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="font-cinzel text-xl tracking-[0.1em] uppercase mb-4">
            Stay Updated
          </h3>
          <p className="text-[var(--muted-foreground)] mb-6">
            Follow us on social media for the latest news and insights.
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="https://www.linkedin.com/company/okbventures/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 border border-gray-200 flex items-center justify-center text-[var(--muted-foreground)] hover:text-[var(--gold)] hover:border-[var(--gold)] transition-colors"
            >
              in
            </a>
            <a
              href="https://x.com/okbventures"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 border border-gray-200 flex items-center justify-center text-[var(--muted-foreground)] hover:text-[var(--gold)] hover:border-[var(--gold)] transition-colors"
            >
              𝕏
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
