import { notFound } from "next/navigation";
import { Flash } from "@/components/flash";
import { ResultPanel } from "@/components/result-panel";
import { requireReporter } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteNoteAction } from "@/server/note-actions";

export default async function DeskNotePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const user = await requireReporter();
  const { id } = await params;
  const query = await searchParams;
  const note = await prisma.symptomNote.findUnique({ where: { id } });
  if (!note || note.authorId !== user.id) notFound();
  return (
    <div className="stack">
      <Flash notice={query.notice} error={query.error} />
      <ResultPanel note={note} />
      <form action={deleteNoteAction} className="card stack">
        <input type="hidden" name="id" value={note.id} />
        <input type="hidden" name="back" value={`/desk/notes/${note.id}`} />
        <label className="check">
          <input type="checkbox" name="confirm" value="yes" required />
          Delete this note from my desk
        </label>
        <button className="btn" type="submit">
          Delete note
        </button>
      </form>
    </div>
  );
}
