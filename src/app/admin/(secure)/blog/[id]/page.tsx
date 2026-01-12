"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import type { BlogPost } from "@/lib/db";

export default function BlogEditorPage() {
  const router = useRouter();
  const params = useParams();
  const isNew = params.id === "new";
  const id = isNew ? null : params.id;

  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [post, setPost] = useState<Partial<BlogPost>>({
    title: "",
    slug: "",
    date: new Date().toISOString().split("T")[0],
    content: "",
    subtitle: "",
    image: "",
    status: "draft",
    category: "news",
  });

  useEffect(() => {
    if (!isNew && id) {
      fetch(`/api/admin/blog`)
        .then((res) => res.json())
        .then((posts) => {
          const found = posts.find((p: BlogPost) => p.id === parseInt(id as string));
          if (found) {
            setPost(found);
          }
          setLoading(false);
        })
        .catch(() => {
          setError("Failed to load post");
          setLoading(false);
        });
    }
  }, [isNew, id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const url = isNew ? "/api/admin/blog" : `/api/admin/blog/${id}`;
      const method = isNew ? "POST" : "PUT";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(post),
      });

      if (!response.ok) {
        throw new Error("Failed to save post");
      }

      router.push("/admin/blog");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this post?")) return;

    setDeleting(true);
    try {
      const response = await fetch(`/api/admin/blog/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete post");
      }

      router.push("/admin/blog");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete");
      setDeleting(false);
    }
  };

  const generateSlug = (title: string) => {
    return title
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
          {isNew ? "New Blog Post" : "Edit Blog Post"}
        </h1>
        <Link
          href="/admin/blog"
          className="text-sm text-[var(--muted-foreground)] hover:text-[var(--admin-accent)]"
        >
          ← Back to Blog
        </Link>
      </div>

      {error && (
        <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-800 text-sm rounded">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-[var(--admin-border)] p-6">
        <div className="space-y-6">
          <div>
            <label className={labelClass}>Title *</label>
            <input
              type="text"
              required
              value={post.title || ""}
              onChange={(e) => {
                const title = e.target.value;
                setPost((prev) => ({
                  ...prev,
                  title,
                  slug: isNew ? generateSlug(title) : prev.slug,
                }));
              }}
              className={inputClass}
            />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className={labelClass}>Slug *</label>
              <input
                type="text"
                required
                value={post.slug || ""}
                onChange={(e) => setPost((prev) => ({ ...prev, slug: e.target.value }))}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Date *</label>
              <input
                type="date"
                required
                value={post.date || ""}
                onChange={(e) => setPost((prev) => ({ ...prev, date: e.target.value }))}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Status</label>
              <select
                value={post.status || "draft"}
                onChange={(e) => setPost((prev) => ({ ...prev, status: e.target.value as "draft" | "published" }))}
                className={inputClass}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
          </div>

          <div>
            <label className={labelClass}>Subtitle</label>
            <input
              type="text"
              value={post.subtitle || ""}
              onChange={(e) => setPost((prev) => ({ ...prev, subtitle: e.target.value }))}
              placeholder="Brief summary for listings and SEO"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Content *</label>
            <textarea
              rows={15}
              required
              value={post.content || ""}
              onChange={(e) => setPost((prev) => ({ ...prev, content: e.target.value }))}
              placeholder="Write your post content here. Separate paragraphs with blank lines."
              className={inputClass + " font-mono text-sm"}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Image URL</label>
              <input
                type="url"
                value={post.image || ""}
                onChange={(e) => setPost((prev) => ({ ...prev, image: e.target.value }))}
                placeholder="https://"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Category</label>
              <select
                value={post.category || "news"}
                onChange={(e) => setPost((prev) => ({ ...prev, category: e.target.value }))}
                className={inputClass}
              >
                <option value="news">News</option>
                <option value="insights">Insights</option>
                <option value="announcements">Announcements</option>
              </select>
            </div>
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
                {deleting ? "Deleting..." : "Delete Post"}
              </button>
            )}
          </div>
          <div className="flex gap-3">
            <Link
              href="/admin/blog"
              className="px-4 py-2 text-sm text-[var(--muted-foreground)] hover:text-black"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2 bg-[var(--admin-accent)] text-white text-sm rounded hover:bg-blue-600 transition-colors disabled:opacity-50"
            >
              {saving ? "Saving..." : isNew ? "Create Post" : "Save Changes"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
