import { notFound } from "next/navigation";
import { Flash } from "@/components/flash";
import { ResultPanel } from "@/components/result-panel";
import { requirePermission } from "@/lib/auth";
import { canDeleteUsers } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";
import { deleteNoteAction, reclassifyNoteAction } from "@/server/note-actions";

export default async function AdminNotePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const actor = await requirePermission("notes.read");
  const { id } = await params;
  const query = await searchParams;
  const note = await prisma.symptomNote.findUnique({ where: { id }, include: { author: true } });
  if (!note) notFound();
  const canManage = actor.role.permissions.some((row) => row.permission.key === "notes.manage");
  const canJobs = actor.role.permissions.some((row) => row.permission.key === "jobs.manage");
  return (
    <div className="stack">
      <Flash notice={query.notice} error={query.error} />
      <ResultPanel note={{ ...note, authorName: note.author.name }} />
      {canJobs ? (
        <form action={reclassifyNoteAction}>
          <input type="hidden" name="id" value={note.id} />
          <button className="btn" type="submit">
            Run URGENCY_CLASSIFY again
          </button>
        </form>
      ) : null}
      {canManage ? (
        <form action={deleteNoteAction} className="card stack">
          <input type="hidden" name="id" value={note.id} />
          <input type="hidden" name="back" value={`/admin/notes/${note.id}`} />
          <label className="check">
            <input type="checkbox" name="confirm" value="yes" required />
            Delete this note
          </label>
          <button className="btn" type="submit">
            Delete note
          </button>
        </form>
      ) : null}
      {canDeleteUsers(actor) ? null : <p className="fine">Staff can review this note. Deleting users and editing roles stay with administrators.</p>}
    </div>
  );
}
