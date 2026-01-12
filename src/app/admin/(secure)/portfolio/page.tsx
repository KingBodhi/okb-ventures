import Link from "next/link";
import { getAllCompanies, ensureSeedPortfolio } from "@/lib/portfolio";

export default function AdminPortfolioPage() {
  ensureSeedPortfolio();
  const companies = getAllCompanies();

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold">Portfolio Companies</h1>
        <Link
          href="/admin/portfolio/new"
          className="px-4 py-2 bg-[var(--admin-accent)] text-white text-sm rounded hover:bg-blue-600 transition-colors"
        >
          + Add Company
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-[var(--admin-border)] overflow-hidden">
        <table className="w-full">
          <thead className="bg-[var(--admin-muted)]">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider">
                Company
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider">
                Sector
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider">
                Featured
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--admin-border)]">
            {companies.map((company) => (
              <tr key={company.id} className="hover:bg-[var(--admin-muted)]">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="font-medium">{company.name}</div>
                  <div className="text-sm text-[var(--muted-foreground)]">{company.slug}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm">
                    {company.category === "own_ventures" ? "Own Venture" : "Investment"}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">{company.sector}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      company.status === "active"
                        ? "bg-green-100 text-green-800"
                        : company.status === "exited"
                        ? "bg-gray-100 text-gray-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {company.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {company.featured ? "⭐" : "-"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <Link
                    href={`/admin/portfolio/${company.id}`}
                    className="text-[var(--admin-accent)] hover:underline text-sm"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
            {companies.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-[var(--muted-foreground)]">
                  No companies yet.{" "}
                  <Link href="/admin/portfolio/new" className="text-[var(--admin-accent)] hover:underline">
                    Add your first company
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
