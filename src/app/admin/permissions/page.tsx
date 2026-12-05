import { PageHeader } from "@/components/page-header";
import { requireDesk } from "@/lib/auth";
import { staffDenied } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";

export default async function PermissionsPage() {
  const actor = await requireDesk();
  const permissions = await prisma.permission.findMany({
    include: { roles: { include: { role: true } } },
    orderBy: { key: "asc" },
  });
  return (
    <div className="stack">
      <PageHeader
        kicker="Permissions"
        title="Keys on the desk"
        lede={
          actor.role.name === "ADMIN"
            ? "Administrators can edit these on a role. users.delete and roles.manage stay off the staff role."
            : "You can read this list. Staff cannot edit roles or delete users."
        }
      />
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Key</th>
              <th>Meaning</th>
              <th>Roles</th>
            </tr>
          </thead>
          <tbody>
            {permissions.map((permission) => (
              <tr key={permission.id}>
                <td>
                  {permission.key}
                  {staffDenied(permission.key) ? <div className="fine">Denied to staff</div> : null}
                </td>
                <td>{permission.description}</td>
                <td>{permission.roles.map((row) => row.role.name).join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
