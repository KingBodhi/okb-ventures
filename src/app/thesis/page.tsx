import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Investment Thesis",
  description: "Our investment philosophy, focus areas, and what we look for in transformative companies.",
};

const focusAreas = [
  {
    title: "Technology Infrastructure",
    icon: "🔧",
    description: "Core systems that power the next generation of applications—from decentralized networks to privacy-preserving computation.",
    examples: ["Decentralized Infrastructure", "Developer Tools", "Data Infrastructure", "Cloud & Edge Computing"],
  },
  {
    title: "Privacy & Security",
    icon: "🛡️",
    description: "Technologies that protect individual sovereignty and organizational security in an increasingly connected world.",
    examples: ["Encrypted Communications", "Identity & Access", "Security Operations", "Privacy Hardware"],
  },
  {
    title: "Oklahoma Development",
    icon: "🏛️",
    description: "Ventures that strengthen Oklahoma's economy and improve quality of life for our communities.",
    examples: ["Manufacturing", "Real Estate", "Agriculture Tech", "Local Services"],
  },
  {
    title: "Frontier Technologies",
    icon: "🚀",
    description: "Bold bets on transformative technologies that can reshape industries and create new paradigms.",
    examples: ["Aerospace", "Artificial Intelligence", "Robotics", "Clean Energy"],
  },
];

const investmentStages = [
  {
    stage: "Pre-Seed",
    check: "$100K - $500K",
    description: "Early conviction in exceptional founders with a clear vision",
  },
  {
    stage: "Seed",
    check: "$500K - $2M",
    description: "Product-market fit exploration with initial traction",
  },
  {
    stage: "Series A",
    check: "$2M - $10M",
    description: "Scaling proven models with strong unit economics",
  },
  {
    stage: "Growth",
    check: "$10M+",
    description: "Expansion capital for category leaders",
  },
];

const investmentCriteria = [
  {
    title: "Exceptional Founders",
    description: "We back founders with deep domain expertise, relentless drive, and the integrity to build lasting institutions. We value operators who have lived the problems they're solving.",
  },
  {
    title: "Large Market Opportunity",
    description: "We invest in companies addressing significant problems with the potential for outsized returns. We're looking for businesses that can become category-defining.",
  },
  {
    title: "Defensible Advantage",
    description: "We seek companies building durable competitive moats—whether through technology, network effects, regulatory expertise, or unique market positioning.",
  },
  {
    title: "Values Alignment",
    description: "We partner with founders who share our commitment to building with integrity, serving customers well, and creating positive impact for communities.",
  },
];

export default function ThesisPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-[var(--dark-bg)]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-24">
          <p className="text-[var(--gold)] tracking-[0.3em] uppercase text-sm mb-6 animate-fade-in">
            Investment Philosophy
          </p>
          <h1 className="font-cinzel text-white text-4xl md:text-6xl tracking-[0.1em] uppercase mb-6 animate-fade-in animate-delay-100">
            Our Thesis
          </h1>
          <div className="w-16 h-0.5 bg-[var(--gold)] mx-auto mb-8 animate-fade-in animate-delay-200" />
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto animate-fade-in animate-delay-200">
            Patient capital for founders building transformative companies with lasting impact.
          </p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-4">Our Approach</p>
            <h2 className="font-cinzel text-3xl md:text-4xl tracking-[0.1em] uppercase mb-4">
              Long-Term Value Creation
            </h2>
            <div className="heading-divider" />
          </div>

          <div className="prose prose-lg max-w-none text-[var(--muted-foreground)] leading-relaxed space-y-6">
            <p>
              OKB Ventures is backed by the Oklahoma Billionaire Family Office, allowing us to take a
              generational view on investments. Unlike traditional venture funds with fixed time horizons,
              we can be patient partners, supporting founders through the full lifecycle of building an
              enduring company.
            </p>
            <p>
              We operate with a dual mandate: building our own ventures within the OKB ecosystem while
              investing in exceptional founders worldwide. This gives us operational empathy—we understand
              the challenges of building because we're building ourselves.
            </p>
            <p>
              Our investments are united by a common thread: creating value that benefits Oklahomans.
              Whether through direct job creation, technological advancement, or returns that fuel further
              investment in our state, every company in our portfolio contributes to our mission of
              building Oklahoma's future.
            </p>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-24 px-6 bg-[var(--muted)]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-4">What We Invest In</p>
            <h2 className="font-cinzel text-3xl md:text-4xl tracking-[0.1em] uppercase mb-4">
              Focus Areas
            </h2>
            <div className="heading-divider" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {focusAreas.map((area) => (
              <div key={area.title} className="venture-card">
                <div className="w-12 h-12 bg-[var(--gold)]/10 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-2xl">{area.icon}</span>
                </div>
                <h3 className="font-cinzel text-xl tracking-[0.05em] mb-4">{area.title}</h3>
                <p className="text-[var(--muted-foreground)] leading-relaxed mb-6">
                  {area.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {area.examples.map((example) => (
                    <span
                      key={example}
                      className="text-xs px-3 py-1 bg-[var(--muted)] rounded-full text-[var(--muted-foreground)]"
                    >
                      {example}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Criteria */}
      <section className="py-24 px-6 bg-[var(--dark-bg)] dark-section">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold-light)] mb-4">What We Look For</p>
            <h2 className="font-cinzel text-white text-3xl md:text-4xl tracking-[0.1em] uppercase mb-4">
              Investment Criteria
            </h2>
            <div className="w-16 h-0.5 bg-[var(--gold-light)] mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {investmentCriteria.map((criterion, index) => (
              <div key={criterion.title} className="venture-card-dark p-8">
                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 bg-[var(--gold)]/20 rounded flex items-center justify-center flex-shrink-0 text-[var(--gold)] font-cinzel">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-cinzel text-[var(--gold-light)] text-lg tracking-[0.05em] mb-3">
                      {criterion.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {criterion.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Stages */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-4">Stage Agnostic</p>
            <h2 className="font-cinzel text-3xl md:text-4xl tracking-[0.1em] uppercase mb-4">
              Investment Stages
            </h2>
            <div className="heading-divider" />
            <p className="text-[var(--muted-foreground)] mt-6 max-w-2xl mx-auto">
              We invest across all stages, from pre-seed to growth. Our check sizes scale with
              conviction and opportunity.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {investmentStages.map((stage) => (
              <div key={stage.stage} className="venture-card text-center">
                <h3 className="font-cinzel text-xl tracking-[0.05em] mb-2">{stage.stage}</h3>
                <p className="text-[var(--gold)] font-semibold mb-4">{stage.check}</p>
                <p className="text-sm text-[var(--muted-foreground)]">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-6 bg-[var(--muted)]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-4">How We Work</p>
            <h2 className="font-cinzel text-3xl md:text-4xl tracking-[0.1em] uppercase mb-4">
              Our Process
            </h2>
            <div className="heading-divider" />
          </div>

          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-[var(--gold)] rounded-full flex items-center justify-center flex-shrink-0 text-black font-cinzel font-bold">
                1
              </div>
              <div>
                <h3 className="font-cinzel text-xl tracking-[0.05em] mb-2">Introduction</h3>
                <p className="text-[var(--muted-foreground)] leading-relaxed">
                  Submit your pitch through our website or get introduced by someone in our network.
                  We review every submission and respond within two weeks.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-[var(--gold)] rounded-full flex items-center justify-center flex-shrink-0 text-black font-cinzel font-bold">
                2
              </div>
              <div>
                <h3 className="font-cinzel text-xl tracking-[0.05em] mb-2">Discovery</h3>
                <p className="text-[var(--muted-foreground)] leading-relaxed">
                  If there's mutual interest, we schedule a discovery call to understand your vision,
                  team, and market opportunity. We come prepared with questions specific to your business.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-[var(--gold)] rounded-full flex items-center justify-center flex-shrink-0 text-black font-cinzel font-bold">
                3
              </div>
              <div>
                <h3 className="font-cinzel text-xl tracking-[0.05em] mb-2">Deep Dive</h3>
                <p className="text-[var(--muted-foreground)] leading-relaxed">
                  For companies that excite us, we conduct thorough due diligence—customer calls,
                  technical assessment, market analysis, and reference checks. We move quickly but never skip steps.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-[var(--gold)] rounded-full flex items-center justify-center flex-shrink-0 text-black font-cinzel font-bold">
                4
              </div>
              <div>
                <h3 className="font-cinzel text-xl tracking-[0.05em] mb-2">Partnership</h3>
                <p className="text-[var(--muted-foreground)] leading-relaxed">
                  When we commit, we move fast. We pride ourselves on clean term sheets, founder-friendly
                  terms, and closing within weeks. Our partnership extends far beyond capital.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-[var(--dark-bg)] dark-section">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold-light)] mb-4">Get Started</p>
          <h2 className="font-cinzel text-white text-3xl md:text-4xl tracking-[0.1em] uppercase mb-4">
            Ready to Build Together?
          </h2>
          <div className="w-16 h-0.5 bg-[var(--gold-light)] mx-auto mb-8" />
          <p className="text-gray-300 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Whether you're a founder with a bold vision or an investor seeking meaningful opportunities,
            we'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary">
              Submit a Pitch
            </Link>
            <Link href="/portfolio" className="btn-white">
              View Portfolio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
