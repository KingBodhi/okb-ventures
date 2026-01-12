"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import type { PortfolioCompany } from "@/lib/db";

export default function PortfolioEditorPage() {
  const router = useRouter();
  const params = useParams();
  const isNew = params.id === "new";
  const id = isNew ? null : params.id;

  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [company, setCompany] = useState<Partial<PortfolioCompany>>({
    name: "",
    slug: "",
    category: "own_ventures",
    sector: "",
    status: "building",
    stage: "",
    tagline: "",
    description: "",
    website: "",
    logo_url: "",
    founded_year: null,
    location: "",
    featured: 0,
  });

  useEffect(() => {
    if (!isNew && id) {
      fetch(`/api/admin/portfolio`)
        .then((res) => res.json())
        .then((companies) => {
          const found = companies.find((c: PortfolioCompany) => c.id === parseInt(id as string));
          if (found) {
            setCompany(found);
          }
          setLoading(false);
        })
        .catch(() => {
          setError("Failed to load company");
          setLoading(false);
        });
    }
  }, [isNew, id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const url = isNew ? "/api/admin/portfolio" : `/api/admin/portfolio/${id}`;
      const method = isNew ? "POST" : "PUT";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(company),
      });

      if (!response.ok) {
        throw new Error("Failed to save company");
      }

      router.push("/admin/portfolio");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this company?")) return;

    setDeleting(true);
    try {
      const response = await fetch(`/api/admin/portfolio/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete company");
      }

      router.push("/admin/portfolio");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete");
      setDeleting(false);
    }
  };

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  const inputClass =
    "w-full px-4 py-2 border border-gray-200 rounded focus:border-[var(--admin-accent)] focus:ring-1 focus:ring-[var(--admin-accent)] outline-none transition-colors";
  const labelClass = "block text-sm font-medium text-[var(--muted-foreground)] mb-1";

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold">
          {isNew ? "Add Company" : "Edit Company"}
        </h1>
        <Link
          href="/admin/portfolio"
          className="text-sm text-[var(--muted-foreground)] hover:text-[var(--admin-accent)]"
        >
          ← Back to Portfolio
        </Link>
      </div>

      {error && (
        <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-800 text-sm rounded">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-[var(--admin-border)] p-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className={labelClass}>Company Name *</label>
            <input
              type="text"
              required
              value={company.name || ""}
              onChange={(e) => {
                const name = e.target.value;
                setCompany((prev) => ({
                  ...prev,
                  name,
                  slug: isNew ? generateSlug(name) : prev.slug,
                }));
              }}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Slug *</label>
            <input
              type="text"
              required
              value={company.slug || ""}
              onChange={(e) => setCompany((prev) => ({ ...prev, slug: e.target.value }))}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Category *</label>
            <select
              required
              value={company.category || "own_ventures"}
              onChange={(e) => setCompany((prev) => ({ ...prev, category: e.target.value }))}
              className={inputClass}
            >
              <option value="own_ventures">Own Venture</option>
              <option value="external_investments">External Investment</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Sector *</label>
            <input
              type="text"
              required
              value={company.sector || ""}
              onChange={(e) => setCompany((prev) => ({ ...prev, sector: e.target.value }))}
              placeholder="e.g., Technology Infrastructure"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Status</label>
            <select
              value={company.status || "building"}
              onChange={(e) => setCompany((prev) => ({ ...prev, status: e.target.value }))}
              className={inputClass}
            >
              <option value="building">Building</option>
              <option value="active">Active</option>
              <option value="exited">Exited</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Stage</label>
            <select
              value={company.stage || ""}
              onChange={(e) => setCompany((prev) => ({ ...prev, stage: e.target.value }))}
              className={inputClass}
            >
              <option value="">Select stage</option>
              <option value="Pre-Seed">Pre-Seed</option>
              <option value="Seed">Seed</option>
              <option value="Series A">Series A</option>
              <option value="Series B">Series B</option>
              <option value="Growth">Growth</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className={labelClass}>Tagline</label>
            <input
              type="text"
              value={company.tagline || ""}
              onChange={(e) => setCompany((prev) => ({ ...prev, tagline: e.target.value }))}
              placeholder="Brief one-liner about the company"
              className={inputClass}
            />
          </div>

          <div className="md:col-span-2">
            <label className={labelClass}>Description</label>
            <textarea
              rows={4}
              value={company.description || ""}
              onChange={(e) => setCompany((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Full company description"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Website</label>
            <input
              type="url"
              value={company.website || ""}
              onChange={(e) => setCompany((prev) => ({ ...prev, website: e.target.value }))}
              placeholder="https://"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Logo URL</label>
            <input
              type="url"
              value={company.logo_url || ""}
              onChange={(e) => setCompany((prev) => ({ ...prev, logo_url: e.target.value }))}
              placeholder="https://"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Founded Year</label>
            <input
              type="number"
              value={company.founded_year || ""}
              onChange={(e) =>
                setCompany((prev) => ({
                  ...prev,
                  founded_year: e.target.value ? parseInt(e.target.value) : null,
                }))
              }
              placeholder="2024"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Location</label>
            <input
              type="text"
              value={company.location || ""}
              onChange={(e) => setCompany((prev) => ({ ...prev, location: e.target.value }))}
              placeholder="City, State"
              className={inputClass}
            />
          </div>

          <div className="md:col-span-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={!!company.featured}
                onChange={(e) =>
                  setCompany((prev) => ({ ...prev, featured: e.target.checked ? 1 : 0 }))
                }
                className="w-4 h-4 text-[var(--admin-accent)] border-gray-300 rounded focus:ring-[var(--admin-accent)]"
              />
              <span className="text-sm">Featured on homepage</span>
            </label>
          </div>
        </div>

        <div className="flex items-center justify-between mt-8 pt-6 border-t border-[var(--admin-border)]">
          <div>
            {!isNew && (
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="text-sm text-red-600 hover:text-red-800 disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete Company"}
              </button>
            )}
          </div>
          <div className="flex gap-3">
            <Link
              href="/admin/portfolio"
              className="px-4 py-2 text-sm text-[var(--muted-foreground)] hover:text-black"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2 bg-[var(--admin-accent)] text-white text-sm rounded hover:bg-blue-600 transition-colors disabled:opacity-50"
            >
              {saving ? "Saving..." : isNew ? "Create Company" : "Save Changes"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
