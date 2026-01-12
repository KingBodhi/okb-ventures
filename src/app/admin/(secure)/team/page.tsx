import Link from "next/link";
import { getAllMembers, ensureSeedTeam } from "@/lib/team";

export default function AdminTeamPage() {
  ensureSeedTeam();
  const members = getAllMembers();

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold">Team Members</h1>
        <Link
          href="/admin/team/new"
          className="px-4 py-2 bg-[var(--admin-accent)] text-white text-sm rounded hover:bg-blue-600 transition-colors"
        >
          + Add Member
        </Link>
      </div>

      <div className="bg-white rounded-lg border border-[var(--admin-border)] overflow-hidden">
        <table className="w-full">
          <thead className="bg-[var(--admin-muted)]">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider">
                Title
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider">
                Order
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--admin-border)]">
            {members.map((member) => (
              <tr key={member.id} className="hover:bg-[var(--admin-muted)]">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[var(--admin-muted)] rounded-full flex items-center justify-center text-sm">
                      {member.photo_url ? (
                        <img
                          src={member.photo_url}
                          alt={member.name}
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        member.name.charAt(0)
                      )}
                    </div>
                    <span className="font-medium">{member.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">{member.title}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      member.type === "leadership"
                        ? "bg-blue-100 text-blue-800"
                        : member.type === "advisory"
                        ? "bg-purple-100 text-purple-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {member.type}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">{member.order_index}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <Link
                    href={`/admin/team/${member.id}`}
                    className="text-[var(--admin-accent)] hover:underline text-sm"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
            {members.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-[var(--muted-foreground)]">
                  No team members yet.{" "}
                  <Link href="/admin/team/new" className="text-[var(--admin-accent)] hover:underline">
                    Add your first member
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
