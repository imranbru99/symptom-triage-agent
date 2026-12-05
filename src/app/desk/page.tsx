import Link from "next/link";
import { Disclaimer } from "@/components/disclaimer";
import { PageHeader } from "@/components/page-header";
import { UrgencyStamp } from "@/components/urgency-stamp";
import { requireReporter } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deskSettings } from "@/lib/settings";

export default async function DeskHome() {
  const user = await requireReporter();
  const [settings, notes, unread] = await Promise.all([
    deskSettings(),
    prisma.symptomNote.findMany({ where: { authorId: user.id }, orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.notification.count({ where: { userId: user.id, read: false } }),
  ]);
  const counts = {
    emergency: notes.filter((note) => note.classified && note.urgency === "emergency").length,
    soon: notes.filter((note) => note.classified && note.urgency === "soon").length,
    routine: notes.filter((note) => note.classified && note.urgency === "routine").length,
  };
  return (
    <div className="stack">
      <PageHeader
        kicker={`Hello, ${user.name}`}
        title="Your symptom notes"
        lede={settings.triageEnabled ? "Sorting is on. A new note is stamped as soon as URGENCY_CLASSIFY finishes." : "Sorting is paused. New notes wait until triageEnabled is turned on."}
      />
      <Disclaimer />
      <div className="grid-3">
        <article className="card stat">
          <span className="fine">Recent emergency</span>
          <strong>{counts.emergency}</strong>
        </article>
        <article className="card stat">
          <span className="fine">Recent soon</span>
          <strong>{counts.soon}</strong>
        </article>
        <article className="card stat">
          <span className="fine">Unread alerts</span>
          <strong>{unread}</strong>
        </article>
      </div>
      <div className="cluster">
        <Link className="btn btn-red" href="/desk/notes/new">
          Record a note
        </Link>
        <Link className="btn" href="/desk/notes">
          All notes
        </Link>
      </div>
      <div className="stack">
        {notes.map((note) => (
          <Link key={note.id} href={`/desk/notes/${note.id}`} className="card cluster" style={{ textDecoration: "none" }}>
            <UrgencyStamp urgency={note.urgency} classified={note.classified} />
            <span>{note.text.slice(0, 140)}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
