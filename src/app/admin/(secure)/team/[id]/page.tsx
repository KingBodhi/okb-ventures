"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import type { TeamMember } from "@/lib/db";

export default function TeamEditorPage() {
  const router = useRouter();
  const params = useParams();
  const isNew = params.id === "new";
  const id = isNew ? null : params.id;

  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [member, setMember] = useState<Partial<TeamMember>>({
    name: "",
    title: "",
    type: "leadership",
    bio: "",
    photo_url: "",
    email: "",
    linkedin_url: "",
    twitter_url: "",
    order_index: 0,
  });

  useEffect(() => {
    if (!isNew && id) {
      fetch(`/api/admin/team`)
        .then((res) => res.json())
        .then((members) => {
          const found = members.find((m: TeamMember) => m.id === parseInt(id as string));
          if (found) {
            setMember(found);
          }
          setLoading(false);
        })
        .catch(() => {
          setError("Failed to load member");
          setLoading(false);
        });
    }
  }, [isNew, id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const url = isNew ? "/api/admin/team" : `/api/admin/team/${id}`;
      const method = isNew ? "POST" : "PUT";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(member),
      });

      if (!response.ok) {
        throw new Error("Failed to save member");
      }

      router.push("/admin/team");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this team member?")) return;

    setDeleting(true);
    try {
      const response = await fetch(`/api/admin/team/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete member");
      }

      router.push("/admin/team");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete");
      setDeleting(false);
    }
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
          {isNew ? "Add Team Member" : "Edit Team Member"}
        </h1>
        <Link
          href="/admin/team"
          className="text-sm text-[var(--muted-foreground)] hover:text-[var(--admin-accent)]"
        >
          ← Back to Team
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
            <label className={labelClass}>Name *</label>
            <input
              type="text"
              required
              value={member.name || ""}
              onChange={(e) => setMember((prev) => ({ ...prev, name: e.target.value }))}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Title *</label>
            <input
              type="text"
              required
              value={member.title || ""}
              onChange={(e) => setMember((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="e.g., Managing Partner"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Type *</label>
            <select
              required
              value={member.type || "leadership"}
              onChange={(e) => setMember((prev) => ({ ...prev, type: e.target.value }))}
              className={inputClass}
            >
              <option value="leadership">Leadership</option>
              <option value="advisory">Advisory</option>
              <option value="partner">Partner</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Order Index</label>
            <input
              type="number"
              value={member.order_index || 0}
              onChange={(e) =>
                setMember((prev) => ({ ...prev, order_index: parseInt(e.target.value) || 0 }))
              }
              className={inputClass}
            />
            <p className="text-xs text-[var(--muted-foreground)] mt-1">
              Lower numbers appear first
            </p>
          </div>

          <div className="md:col-span-2">
            <label className={labelClass}>Bio</label>
            <textarea
              rows={4}
              value={member.bio || ""}
              onChange={(e) => setMember((prev) => ({ ...prev, bio: e.target.value }))}
              placeholder="Brief biography"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Photo URL</label>
            <input
              type="url"
              value={member.photo_url || ""}
              onChange={(e) => setMember((prev) => ({ ...prev, photo_url: e.target.value }))}
              placeholder="https://"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Email</label>
            <input
              type="email"
              value={member.email || ""}
              onChange={(e) => setMember((prev) => ({ ...prev, email: e.target.value }))}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>LinkedIn URL</label>
            <input
              type="url"
              value={member.linkedin_url || ""}
              onChange={(e) => setMember((prev) => ({ ...prev, linkedin_url: e.target.value }))}
              placeholder="https://linkedin.com/in/..."
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Twitter/X URL</label>
            <input
              type="url"
              value={member.twitter_url || ""}
              onChange={(e) => setMember((prev) => ({ ...prev, twitter_url: e.target.value }))}
              placeholder="https://x.com/..."
              className={inputClass}
            />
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
                {deleting ? "Deleting..." : "Delete Member"}
              </button>
            )}
          </div>
          <div className="flex gap-3">
            <Link
              href="/admin/team"
              className="px-4 py-2 text-sm text-[var(--muted-foreground)] hover:text-black"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2 bg-[var(--admin-accent)] text-white text-sm rounded hover:bg-blue-600 transition-colors disabled:opacity-50"
            >
              {saving ? "Saving..." : isNew ? "Create Member" : "Save Changes"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
