import Link from "next/link";
import { getAllCompanies, ensureSeedPortfolio } from "@/lib/portfolio";
import { getAllMembers, ensureSeedTeam } from "@/lib/team";
import { getAllPosts, ensureSeedPosts } from "@/lib/blog";
import { getSubmissionStats } from "@/lib/forms";

export default function AdminDashboard() {
  ensureSeedPortfolio();
  ensureSeedTeam();
  ensureSeedPosts();

  const companies = getAllCompanies();
  const members = getAllMembers();
  const posts = getAllPosts();
  const stats = getSubmissionStats();

  const statCards = [
    { label: "Portfolio Companies", value: companies.length, href: "/admin/portfolio", color: "bg-blue-500" },
    { label: "Team Members", value: members.length, href: "/admin/team", color: "bg-green-500" },
    { label: "Blog Posts", value: posts.length, href: "/admin/blog", color: "bg-purple-500" },
    { label: "Total Submissions", value: stats.total, href: "/admin/submissions", color: "bg-orange-500" },
  ];

  const submissionCards = [
    { label: "Investor Inquiries", value: stats.investors, color: "text-blue-600" },
    { label: "Founder Pitches", value: stats.pitches, color: "text-green-600" },
    { label: "General Contacts", value: stats.contacts, color: "text-purple-600" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-8">Dashboard</h1>

      {/* Main Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-12">
        {statCards.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="bg-white rounded-lg border border-[var(--admin-border)] p-6 hover:shadow-md transition-shadow"
          >
            <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center mb-4`}>
              <span className="text-white text-lg font-bold">{stat.value}</span>
            </div>
            <p className="text-sm text-[var(--muted-foreground)]">{stat.label}</p>
          </Link>
        ))}
      </div>

      {/* Submissions Breakdown */}
      <div className="bg-white rounded-lg border border-[var(--admin-border)] p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4">Submissions Breakdown</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {submissionCards.map((card) => (
            <div key={card.label} className="text-center p-4 bg-[var(--admin-muted)] rounded-lg">
              <p className={`text-3xl font-bold ${card.color}`}>{card.value}</p>
              <p className="text-sm text-[var(--muted-foreground)] mt-1">{card.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 text-center">
          <Link
            href="/admin/submissions"
            className="text-sm text-[var(--admin-accent)] hover:underline"
          >
            View All Submissions →
          </Link>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg border border-[var(--admin-border)] p-6">
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/portfolio/new"
            className="px-4 py-2 bg-[var(--admin-accent)] text-white text-sm rounded hover:bg-blue-600 transition-colors"
          >
            + Add Company
          </Link>
          <Link
            href="/admin/team/new"
            className="px-4 py-2 bg-green-500 text-white text-sm rounded hover:bg-green-600 transition-colors"
          >
            + Add Team Member
          </Link>
          <Link
            href="/admin/blog/new"
            className="px-4 py-2 bg-purple-500 text-white text-sm rounded hover:bg-purple-600 transition-colors"
          >
            + New Blog Post
          </Link>
        </div>
      </div>
    </div>
  );
}
