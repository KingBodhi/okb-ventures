import Link from "next/link";
import { getAllPosts, ensureSeedPosts } from "@/lib/blog";

export default function AdminBlogPage() {
  ensureSeedPosts();
  const posts = getAllPosts();

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold">Blog Posts</h1>
        <Link
          href="/admin/blog/new"
          className="px-4 py-2 bg-[var(--admin-accent)] text-white text-sm rounded hover:bg-blue-600 transition-colors"
        >
          + New Post
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-[var(--admin-border)] overflow-hidden">
        <table className="w-full">
          <thead className="bg-[var(--admin-muted)]">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider">
                Title
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--admin-border)]">
            {posts.map((post) => (
              <tr key={post.id} className="hover:bg-[var(--admin-muted)]">
                <td className="px-6 py-4">
                  <div className="font-medium">{post.title}</div>
                  <div className="text-sm text-[var(--muted-foreground)]">{post.slug}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      post.status === "published"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {post.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  {post.category || "-"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--muted-foreground)]">
                  {new Date(post.date).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <Link
                    href={`/admin/blog/${post.id}`}
                    className="text-[var(--admin-accent)] hover:underline text-sm"
                  >
                    Edit
                  </Link>
                  {post.status === "published" && (
                    <>
                      <span className="mx-2 text-gray-300">|</span>
                      <Link
                        href={`/news/${post.slug}`}
                        target="_blank"
                        className="text-[var(--muted-foreground)] hover:text-[var(--admin-accent)] text-sm"
                      >
                        View
                      </Link>
                    </>
                  )}
                </td>
              </tr>
            ))}
            {posts.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-[var(--muted-foreground)]">
                  No posts yet.{" "}
                  <Link href="/admin/blog/new" className="text-[var(--admin-accent)] hover:underline">
                    Create your first post
                  </Link>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
