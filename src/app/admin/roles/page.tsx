import Link from "next/link";
import { Flash } from "@/components/flash";
import { PageHeader } from "@/components/page-header";
import { requireRoleEditor } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function RolesPage({ searchParams }: { searchParams: Promise<{ notice?: string; error?: string }> }) {
  await requireRoleEditor();
  const query = await searchParams;
  const roles = await prisma.role.findMany({
    include: { _count: { select: { users: true, permissions: true } } },
    orderBy: { name: "asc" },
  });
  return (
    <div className="stack">
      <PageHeader kicker="Roles" title="Who can change the desk" lede="Staff never reach this page. Built-in roles can be edited, not deleted." />
      <Flash notice={query.notice} error={query.error} />
      <Link className="btn btn-red btn-small" href="/admin/roles/new">
        New role
      </Link>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Role</th>
              <th>People</th>
              <th>Permissions</th>
              <th>Built in</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((role) => (
              <tr key={role.id}>
                <td>
                  <Link href={`/admin/roles/${role.id}`}>{role.name}</Link>
                  <div className="fine">{role.description}</div>
                </td>
                <td>{role._count.users}</td>
                <td>{role._count.permissions}</td>
                <td>{role.system ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
