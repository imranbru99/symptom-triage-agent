import { notFound } from "next/navigation";
import { Flash } from "@/components/flash";
import { PageHeader } from "@/components/page-header";
import { RoleEditor } from "@/components/role-editor";
import { requireRoleEditor } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteRoleAction } from "@/server/admin-actions";

export default async function RoleDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  await requireRoleEditor();
  const { id } = await params;
  const query = await searchParams;
  const [role, permissions] = await Promise.all([
    prisma.role.findUnique({
      where: { id },
      include: { permissions: true, _count: { select: { users: true } } },
    }),
    prisma.permission.findMany({ orderBy: { key: "asc" } }),
  ]);
  if (!role) notFound();
  return (
    <div className="stack">
      <PageHeader kicker="Role" title={role.name} lede={`${role._count.users} people · ${role.description}`} />
      <Flash notice={query.notice} error={query.error} />
      <RoleEditor
        role={{
          id: role.id,
          name: role.name,
          description: role.description,
          system: role.system,
          permissionIds: role.permissions.map((row) => row.permissionId),
        }}
        permissions={permissions}
      />
      {role.system ? (
        <p className="fine">Built-in roles stay. You can change the description and the allowed keys.</p>
      ) : (
        <form action={deleteRoleAction} className="card stack">
          <input type="hidden" name="id" value={role.id} />
          <p>Delete is refused while anyone still has this role.</p>
          <button className="btn" type="submit">
            Delete role
          </button>
        </form>
      )}
    </div>
  );
}
