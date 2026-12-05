import Link from "next/link";
import { NoteTable } from "@/components/note-table";
import { PageHeader } from "@/components/page-header";
import { requirePermission } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deskSettings } from "@/lib/settings";

export default async function QueuePage() {
  await requirePermission("notes.read");
  const [settings, notes] = await Promise.all([
    deskSettings(),
    prisma.symptomNote.findMany({
      where: { classified: false },
      include: { author: true },
      orderBy: { createdAt: "asc" },
    }),
  ]);
  return (
    <div className="stack">
      <PageHeader
        kicker="Waiting"
        title="Notes the job has not stamped"
        lede={settings.triageEnabled ? "triageEnabled is on. Run pending jobs to stamp these." : "triageEnabled is off. Jobs will wait until the flag is on."}
      />
      <Link className="btn btn-small" href="/admin/jobs">
        Open the job queue
      </Link>
      <NoteTable notes={notes} hrefBase="/admin/notes" showAuthor />
    </div>
  );
}
