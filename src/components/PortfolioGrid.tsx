"use client";

import { useState } from "react";
import Link from "next/link";
import type { PortfolioCompany } from "@/lib/db";

type FilterCategory = "all" | "own_ventures" | "external_investments";
type FilterStatus = "all" | "active" | "building" | "exited";

interface PortfolioGridProps {
  companies: PortfolioCompany[];
}

export default function PortfolioGrid({ companies }: PortfolioGridProps) {
  const [categoryFilter, setCategoryFilter] = useState<FilterCategory>("all");
  const [statusFilter, setStatusFilter] = useState<FilterStatus>("all");

  const filteredCompanies = companies.filter((company) => {
    const matchesCategory = categoryFilter === "all" || company.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || company.status === statusFilter;
    return matchesCategory && matchesStatus;
  });

  const categoryTabs: { value: FilterCategory; label: string }[] = [
    { value: "all", label: "All Companies" },
    { value: "own_ventures", label: "Own Ventures" },
    { value: "external_investments", label: "External Investments" },
  ];

  const statusTabs: { value: FilterStatus; label: string }[] = [
    { value: "all", label: "All" },
    { value: "active", label: "Active" },
    { value: "building", label: "Building" },
    { value: "exited", label: "Exited" },
  ];

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "active":
        return "badge-active";
      case "exited":
        return "badge-exited";
      default:
        return "badge-building";
    }
  };

  const getStageBadgeClass = (stage: string | null) => {
    if (!stage) return "";
    switch (stage.toLowerCase()) {
      case "seed":
        return "badge-seed";
      case "series a":
      case "series-a":
        return "badge-series-a";
      case "growth":
        return "badge-growth";
      default:
        return "badge-building";
    }
  };

  return (
    <div>
      {/* Filter Tabs */}
      <div className="mb-12 space-y-6">
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2">
          {categoryTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setCategoryFilter(tab.value)}
              className={`px-6 py-2 text-sm tracking-[0.1em] uppercase transition-all ${
                categoryFilter === tab.value
                  ? "bg-[var(--gold)] text-black font-medium"
                  : "bg-[var(--muted)] text-[var(--muted-foreground)] hover:bg-[var(--gold)]/20"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Status Filter */}
        <div className="flex flex-wrap justify-center gap-2">
          {statusTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setStatusFilter(tab.value)}
              className={`px-4 py-1.5 text-xs tracking-[0.1em] uppercase border transition-all ${
                statusFilter === tab.value
                  ? "border-[var(--gold)] text-[var(--gold)]"
                  : "border-gray-300 text-[var(--muted-foreground)] hover:border-[var(--gold)]/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <p className="text-center text-sm text-[var(--muted-foreground)] mb-8">
        Showing {filteredCompanies.length} of {companies.length} companies
      </p>

      {/* Companies Grid */}
      {filteredCompanies.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCompanies.map((company) => (
            <div key={company.slug} className="venture-card group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-cinzel text-lg tracking-[0.05em] group-hover:text-[var(--gold)] transition-colors">
                    {company.name}
                  </h3>
                  <p className="text-sm text-[var(--muted-foreground)]">{company.sector}</p>
                </div>
                <span className={getStatusBadgeClass(company.status || "building")}>
                  {company.status || "building"}
                </span>
              </div>

              <p className="text-[var(--muted-foreground)] text-sm leading-relaxed mb-4 line-clamp-3">
                {company.tagline}
              </p>

              <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                <div className="flex gap-2">
                  <span className="text-xs px-2 py-0.5 bg-[var(--muted)] rounded text-[var(--muted-foreground)]">
                    {company.category === "own_ventures" ? "Own Venture" : "Investment"}
                  </span>
                  {company.stage && (
                    <span className={`text-xs px-2 py-0.5 rounded ${getStageBadgeClass(company.stage)}`}>
                      {company.stage}
                    </span>
                  )}
                </div>
                {company.website && (
                  <Link
                    href={company.website}
                    target="_blank"
                    className="text-xs text-[var(--gold)] hover:text-[var(--gold-dark)] transition-colors"
                  >
                    Visit →
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-[var(--muted-foreground)]">No companies match your filters.</p>
          <button
            onClick={() => {
              setCategoryFilter("all");
              setStatusFilter("all");
            }}
            className="mt-4 text-[var(--gold)] hover:text-[var(--gold-dark)] transition-colors"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
