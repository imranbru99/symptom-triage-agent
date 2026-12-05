import { notFound } from "next/navigation";
import { ActionForm } from "@/components/action-form";
import { Flash } from "@/components/flash";
import { PageHeader } from "@/components/page-header";
import { SubmitButton } from "@/components/submit-button";
import { requirePermission } from "@/lib/auth";
import { canDeleteUsers } from "@/lib/permissions";
import { dateTime } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { deleteUserAction, saveUserAction } from "@/server/admin-actions";

export default async function UserDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const actor = await requirePermission("users.read");
  const { id } = await params;
  const query = await searchParams;
  const [user, roles, noteCount] = await Promise.all([
    prisma.user.findUnique({ where: { id }, include: { role: true } }),
    prisma.role.findMany({ orderBy: { name: "asc" } }),
    prisma.symptomNote.count({ where: { authorId: id } }),
  ]);
  if (!user) notFound();
  const canWrite = actor.role.permissions.some((row) => row.permission.key === "users.write");
  const staffBlocked = actor.role.name !== "ADMIN" && user.role.name === "ADMIN";
  const choices = actor.role.name === "ADMIN" ? roles : roles.filter((role) => role.name !== "ADMIN");
  return (
    <div className="stack">
      <PageHeader kicker="Account" title={user.name} lede={`${user.email} · joined ${dateTime(user.createdAt)} · ${noteCount} notes`} />
      <Flash notice={query.notice} error={query.error} />
      {canWrite && !staffBlocked ? (
        <ActionForm action={saveUserAction} className="stack card">
          <input type="hidden" name="id" value={user.id} />
          <label>
            <span>Name</span>
            <input name="name" defaultValue={user.name} required />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" defaultValue={user.email} required />
          </label>
          <label>
            <span>Title</span>
            <input name="title" defaultValue={user.title} />
          </label>
          <label>
            <span>Phone</span>
            <input name="phone" defaultValue={user.phone} />
          </label>
          <label>
            <span>Role</span>
            <select name="roleId" defaultValue={user.roleId}>
              {choices.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.name}
                </option>
              ))}
            </select>
          </label>
          <label className="check">
            <input type="checkbox" name="active" defaultChecked={user.active} /> Active
          </label>
          <SubmitButton>Save account</SubmitButton>
        </ActionForm>
      ) : (
        <p className="card">This administrator account can be edited only by another administrator.</p>
      )}
      {canDeleteUsers(actor) ? (
        <form action={deleteUserAction} className="card stack">
          <p>Deleting is blocked while this person still has symptom notes, and you cannot delete yourself.</p>
          <input type="hidden" name="id" value={user.id} />
          <button className="btn" type="submit">
            Delete account
          </button>
        </form>
      ) : (
        <p className="fine">Staff cannot delete users.</p>
      )}
    </div>
  );
}
