import { ActionForm } from "@/components/action-form";
import { PageHeader } from "@/components/page-header";
import { SubmitButton } from "@/components/submit-button";
import { requirePermission } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { saveUserAction } from "@/server/admin-actions";

export default async function NewUserPage() {
  const actor = await requirePermission("users.write");
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  const choices = actor.role.name === "ADMIN" ? roles : roles.filter((role) => role.name !== "ADMIN");
  return (
    <div className="stack">
      <PageHeader kicker="Users" title="New account" lede="Staff can create user and staff accounts. Only an administrator can create another administrator." />
      <ActionForm action={saveUserAction} className="stack card">
        <label>
          <span>Name</span>
          <input name="name" required />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" required />
        </label>
        <label>
          <span>Password</span>
          <input name="password" type="password" required />
        </label>
        <label>
          <span>Title</span>
          <input name="title" />
        </label>
        <label>
          <span>Phone</span>
          <input name="phone" />
        </label>
        <label>
          <span>Role</span>
          <select name="roleId" defaultValue={choices.find((role) => role.name === "USER")?.id}>
            {choices.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </label>
        <label className="check">
          <input type="checkbox" name="active" defaultChecked /> Active
        </label>
        <SubmitButton>Create account</SubmitButton>
      </ActionForm>
    </div>
  );
}
