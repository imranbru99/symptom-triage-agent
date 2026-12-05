import Link from "next/link";
import { Flash } from "@/components/flash";
import { PageHeader } from "@/components/page-header";
import { requirePermission } from "@/lib/auth";
import { dateTime } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export default async function UsersPage({ searchParams }: { searchParams: Promise<{ notice?: string; error?: string }> }) {
  await requirePermission("users.read");
  const query = await searchParams;
  const users = await prisma.user.findMany({ include: { role: true }, orderBy: { name: "asc" } });
  return (
    <div className="stack">
      <PageHeader kicker="Users" title="Accounts" lede="Staff can update people. Only an administrator can delete an account." />
      <Flash notice={query.notice} error={query.error} />
      <Link className="btn btn-red btn-small" href="/admin/users/new">
        New account
      </Link>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Active</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>
                  <Link href={`/admin/users/${user.id}`}>{user.name}</Link>
                </td>
                <td>{user.email}</td>
                <td>{user.role.name}</td>
                <td>{user.active ? "Yes" : "No"}</td>
                <td>{dateTime(user.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
