import Link from "next/link";
import { Flash } from "@/components/flash";
import { NoteTable } from "@/components/note-table";
import { PageHeader } from "@/components/page-header";
import { requirePermission } from "@/lib/auth";
import { one } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export default async function AdminNotesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; urgency?: string | string[]; notice?: string; error?: string }>;
}) {
  await requirePermission("notes.read");
  const query = await searchParams;
  const q = one(query.q).trim();
  const urgency = one(query.urgency);
  const notes = await prisma.symptomNote.findMany({
    where: {
      ...(q ? { text: { contains: q } } : {}),
      ...(urgency === "waiting" ? { classified: false } : {}),
      ...(urgency === "emergency" || urgency === "soon" || urgency === "routine" ? { classified: true, urgency } : {}),
    },
    include: { author: true },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div className="stack">
      <PageHeader kicker="Notes" title="Every note on the desk" lede="Bands come from phrase lists. They are not diagnoses." />
      <Flash notice={query.notice} error={query.error} />
      <div className="cluster">
        <Link className="btn btn-red btn-small" href="/admin/notes/new">
          Record a note
        </Link>
      </div>
      <form className="cluster" method="get">
        <label>
          <span className="fine">Search</span>
          <input name="q" defaultValue={q} />
        </label>
        <label>
          <span className="fine">Band</span>
          <select name="urgency" defaultValue={urgency}>
            <option value="">Any</option>
            <option value="emergency">Emergency</option>
            <option value="soon">Soon</option>
            <option value="routine">Routine</option>
            <option value="waiting">Waiting</option>
          </select>
        </label>
        <button className="btn btn-small" type="submit">
          Filter
        </button>
      </form>
      <NoteTable notes={notes} hrefBase="/admin/notes" showAuthor />
    </div>
  );
}
