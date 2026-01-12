import type { Metadata } from "next";
import { getAllCompanies, ensureSeedPortfolio } from "@/lib/portfolio";
import PortfolioGrid from "@/components/PortfolioGrid";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Explore the companies in the OKB Ventures portfolio—our own ventures and external investments.",
};

export default function PortfolioPage() {
  ensureSeedPortfolio();
  const companies = getAllCompanies();

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center bg-[var(--dark-bg)]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-24">
          <p className="text-[var(--gold)] tracking-[0.3em] uppercase text-sm mb-6 animate-fade-in">
            Our Companies
          </p>
          <h1 className="font-cinzel text-white text-4xl md:text-6xl tracking-[0.1em] uppercase mb-6 animate-fade-in animate-delay-100">
            Portfolio
          </h1>
          <div className="w-16 h-0.5 bg-[var(--gold)] mx-auto mb-8 animate-fade-in animate-delay-200" />
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto animate-fade-in animate-delay-200">
            Building the future through own ventures and strategic investments in exceptional companies.
          </p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <PortfolioGrid companies={companies} />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-[var(--muted)]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="font-cinzel text-4xl text-[var(--gold)] mb-2">{companies.length}</p>
              <p className="text-sm text-[var(--muted-foreground)] tracking-[0.1em] uppercase">Companies</p>
            </div>
            <div>
              <p className="font-cinzel text-4xl text-[var(--gold)] mb-2">
                {companies.filter(c => c.category === 'own_ventures').length}
              </p>
              <p className="text-sm text-[var(--muted-foreground)] tracking-[0.1em] uppercase">Own Ventures</p>
            </div>
            <div>
              <p className="font-cinzel text-4xl text-[var(--gold)] mb-2">
                {companies.filter(c => c.category === 'external_investments').length}
              </p>
              <p className="text-sm text-[var(--muted-foreground)] tracking-[0.1em] uppercase">Investments</p>
            </div>
            <div>
              <p className="font-cinzel text-4xl text-[var(--gold)] mb-2">
                {companies.filter(c => c.status === 'active').length}
              </p>
              <p className="text-sm text-[var(--muted-foreground)] tracking-[0.1em] uppercase">Active</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
