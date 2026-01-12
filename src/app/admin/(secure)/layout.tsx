import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/admin";
import AdminLogout from "@/components/AdminLogout";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
  { href: "/admin/portfolio", label: "Portfolio", icon: "💼" },
  { href: "/admin/team", label: "Team", icon: "👥" },
  { href: "/admin/blog", label: "Blog", icon: "📝" },
  { href: "/admin/submissions", label: "Submissions", icon: "📬" },
];

export default async function SecureAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("okbv_admin_session")?.value;

  if (!token) {
    redirect("/admin/login");
  }

  const session = getSession(token);
  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-[var(--admin-bg)]">
      {/* Header */}
      <header className="bg-white border-b border-[var(--admin-border)] sticky top-0 z-50">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/admin" className="font-cinzel text-lg tracking-[0.1em] uppercase">
              OKB Ventures
            </Link>
            <span className="text-xs px-2 py-1 bg-[var(--admin-accent)] text-white rounded">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              target="_blank"
              className="text-sm text-[var(--muted-foreground)] hover:text-[var(--admin-accent)] transition-colors"
            >
              View Site →
            </Link>
            <span className="text-sm text-[var(--muted-foreground)]">
              {session.admin.username}
            </span>
            <AdminLogout />
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-[var(--admin-border)] min-h-[calc(100vh-65px)] sticky top-[65px]">
          <nav className="p-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 text-sm text-[var(--muted-foreground)] hover:bg-[var(--admin-muted)] hover:text-[var(--admin-accent)] rounded transition-colors"
              >
                <span>{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
