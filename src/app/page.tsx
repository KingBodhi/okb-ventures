import Link from "next/link";
import { getFeaturedCompanies, ensureSeedPortfolio } from "@/lib/portfolio";
import { ensureSeedTeam } from "@/lib/team";
import { ensureSeedPosts } from "@/lib/blog";

// Ensure seed data on first load
function initializeData() {
  ensureSeedPortfolio();
  ensureSeedTeam();
  ensureSeedPosts();
}

export default function Home() {
  initializeData();
  const featuredCompanies = getFeaturedCompanies();

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-[var(--dark-bg)]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p className="text-[var(--gold)] tracking-[0.3em] uppercase text-sm mb-6 animate-fade-in">
            Venture Capital
          </p>
          <h1 className="font-cinzel text-white text-4xl md:text-6xl lg:text-7xl tracking-[0.1em] uppercase mb-6 animate-fade-in animate-delay-100">
            Building Tomorrow&apos;s Legacy
          </h1>
          <div className="w-16 h-0.5 bg-[var(--gold)] mx-auto mb-8 animate-fade-in animate-delay-200" />
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10 animate-fade-in animate-delay-200">
            A multi-stage venture fund investing in transformative companies that create lasting impact for Oklahoma and beyond.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in animate-delay-300">
            <Link href="/thesis" className="btn-primary">
              Investment Thesis
            </Link>
            <Link href="/contact" className="btn-outline text-[var(--gold-light)] border-[var(--gold-light)] hover:bg-[var(--gold-light)] hover:text-black">
              Submit a Pitch
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-[var(--gold)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Investment Philosophy Preview */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-4">Our Approach</p>
          <h2 className="font-cinzel text-3xl md:text-4xl tracking-[0.1em] uppercase mb-4">
            Patient Capital, Lasting Impact
          </h2>
          <div className="heading-divider" />
          <p className="text-lg text-[var(--muted-foreground)] leading-relaxed mb-8">
            We invest in ventures that enhance the quality of life for Oklahomans and create value for stakeholders worldwide. Backed by the Oklahoma Billionaire Family Office, we bring a long-term perspective to venture capital.
          </p>
          <Link href="/thesis" className="btn-outline">
            Read Our Thesis
          </Link>
        </div>
      </section>

      {/* Dual Focus Section */}
      <section className="py-24 px-6 bg-[var(--dark-bg)] dark-section">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold-light)] mb-4">Investment Strategy</p>
            <h2 className="font-cinzel text-white text-3xl md:text-4xl tracking-[0.1em] uppercase mb-4">
              Dual Investment Approach
            </h2>
            <div className="w-16 h-0.5 bg-[var(--gold-light)] mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Own Ventures */}
            <div className="venture-card-dark p-8">
              <div className="w-12 h-12 bg-[var(--gold)]/20 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">🏛️</span>
              </div>
              <h3 className="font-cinzel text-[var(--gold-light)] text-xl tracking-[0.1em] uppercase mb-4">
                Own Ventures
              </h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                We build and operate companies within the OKB ecosystem. From decentralized infrastructure to Oklahoma manufacturing, our ventures are designed for long-term value creation.
              </p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <span className="text-[var(--gold)]">→</span> Technology Infrastructure
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[var(--gold)]">→</span> Privacy & Security
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[var(--gold)]">→</span> Oklahoma Development
                </li>
              </ul>
            </div>

            {/* External Investments */}
            <div className="venture-card-dark p-8">
              <div className="w-12 h-12 bg-[var(--gold)]/20 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">🌍</span>
              </div>
              <h3 className="font-cinzel text-[var(--gold-light)] text-xl tracking-[0.1em] uppercase mb-4">
                External Investments
              </h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                We partner with exceptional founders building transformative companies worldwide. Our focus is on ventures that align with our values and have the potential to benefit Oklahomans.
              </p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <span className="text-[var(--gold)]">→</span> Pre-seed to Growth
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[var(--gold)]">→</span> Global Opportunities
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[var(--gold)]">→</span> Values-Aligned Founders
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Portfolio */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-4">Portfolio</p>
            <h2 className="font-cinzel text-3xl md:text-4xl tracking-[0.1em] uppercase mb-4">
              Featured Companies
            </h2>
            <div className="heading-divider" />
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {featuredCompanies.map((company) => (
              <div key={company.slug} className="venture-card">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-cinzel text-xl tracking-[0.05em]">{company.name}</h3>
                    <p className="text-sm text-[var(--muted-foreground)]">{company.sector}</p>
                  </div>
                  <span className={company.status === 'active' ? 'badge-active' : 'badge-building'}>
                    {company.status}
                  </span>
                </div>
                <p className="text-[var(--muted-foreground)] leading-relaxed mb-4">
                  {company.tagline}
                </p>
                {company.website && (
                  <Link
                    href={company.website}
                    target="_blank"
                    className="text-sm text-[var(--gold)] hover:text-[var(--gold-dark)] transition-colors"
                  >
                    Visit Website →
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/portfolio" className="btn-outline">
              View Full Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* For Founders */}
      <section className="py-24 px-6 bg-[var(--muted)]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-4">For Founders</p>
              <h2 className="font-cinzel text-3xl md:text-4xl tracking-[0.1em] uppercase mb-6">
                Building Something Transformative?
              </h2>
              <div className="heading-divider-left" />
              <p className="text-[var(--muted-foreground)] leading-relaxed mb-6">
                We partner with visionary founders who are building companies that matter. If you&apos;re creating something that can make a lasting impact, we want to hear from you.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <span className="text-[var(--gold)] mt-1">✓</span>
                  <span className="text-[var(--muted-foreground)]">Patient capital with a long-term perspective</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[var(--gold)] mt-1">✓</span>
                  <span className="text-[var(--muted-foreground)]">Access to the OKB ecosystem and network</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[var(--gold)] mt-1">✓</span>
                  <span className="text-[var(--muted-foreground)]">Operational support from experienced operators</span>
                </li>
              </ul>
              <Link href="/contact" className="btn-primary">
                Submit Your Pitch
              </Link>
            </div>
            <div className="bg-[var(--dark-bg)] p-8 rounded-lg border-l-4 border-[var(--gold)]">
              <h3 className="font-cinzel text-[var(--gold-light)] text-xl tracking-[0.1em] uppercase mb-6">
                What We Look For
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <span className="w-8 h-8 bg-[var(--gold)]/20 rounded flex items-center justify-center flex-shrink-0 text-[var(--gold)]">1</span>
                  <div>
                    <p className="text-white font-medium mb-1">Exceptional Founders</p>
                    <p className="text-gray-400 text-sm">Passionate, resilient leaders with deep domain expertise</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-8 h-8 bg-[var(--gold)]/20 rounded flex items-center justify-center flex-shrink-0 text-[var(--gold)]">2</span>
                  <div>
                    <p className="text-white font-medium mb-1">Large Market Opportunity</p>
                    <p className="text-gray-400 text-sm">Addressing significant problems with scalable solutions</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-8 h-8 bg-[var(--gold)]/20 rounded flex items-center justify-center flex-shrink-0 text-[var(--gold)]">3</span>
                  <div>
                    <p className="text-white font-medium mb-1">Values Alignment</p>
                    <p className="text-gray-400 text-sm">Building with integrity and positive community impact</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* For Investors */}
      <section className="py-24 px-6 bg-[var(--dark-bg)] dark-section">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold-light)] mb-4">For Investors</p>
          <h2 className="font-cinzel text-white text-3xl md:text-4xl tracking-[0.1em] uppercase mb-4">
            Partner With Us
          </h2>
          <div className="w-16 h-0.5 bg-[var(--gold-light)] mx-auto mb-8" />
          <p className="text-gray-300 text-lg leading-relaxed mb-10">
            Qualified investors seeking exposure to high-potential ventures with a focus on long-term value creation are invited to explore partnership opportunities with OKB Ventures.
          </p>
          <Link href="/contact" className="btn-white">
            Investor Inquiries
          </Link>
        </div>
      </section>
    </>
  );
}
