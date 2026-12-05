import { PageHeader } from "@/components/page-header";
import { RoleEditor } from "@/components/role-editor";
import { requireRoleEditor } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function NewRolePage() {
  await requireRoleEditor();
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  return (
    <div className="stack">
      <PageHeader kicker="Roles" title="New role" lede="Custom roles start empty. Staff still cannot receive delete-user or role-edit keys if you later rename them to STAFF." />
      <RoleEditor permissions={permissions} />
    </div>
  );
}
