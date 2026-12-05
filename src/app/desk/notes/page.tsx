import { Flash } from "@/components/flash";
import { NoteTable } from "@/components/note-table";
import { PageHeader } from "@/components/page-header";
import { requireReporter } from "@/lib/auth";
import { one } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export default async function DeskNotesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; urgency?: string | string[]; notice?: string; error?: string }>;
}) {
  const user = await requireReporter();
  const query = await searchParams;
  const q = one(query.q).trim();
  const urgency = one(query.urgency);
  const notes = await prisma.symptomNote.findMany({
    where: {
      authorId: user.id,
      ...(q ? { text: { contains: q } } : {}),
      ...(urgency === "waiting" ? { classified: false } : {}),
      ...(urgency === "emergency" || urgency === "soon" || urgency === "routine"
        ? { classified: true, urgency }
        : {}),
    },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div className="stack">
      <PageHeader kicker="Notes" title="What you recorded" lede="Only your notes appear here. This list is not a diagnosis." />
      <Flash notice={query.notice} error={query.error} />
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
        <button className="btn btn-red btn-small" type="submit">
          Filter
        </button>
      </form>
      <NoteTable notes={notes} hrefBase="/desk/notes" />
    </div>
  );
}
