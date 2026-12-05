import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { requirePermission } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function AdminExportPage() {
  await requirePermission("notes.export");
  const count = await prisma.symptomNote.count();
  return (
    <div className="stack">
      <PageHeader kicker="CSV" title="Download the desk" lede={`${count} notes, including every author.`} />
      <p>Columns: id, time, author, email, urgency, classified, matched phrases, text, and guidance. Unsorted notes export as waiting.</p>
      <Link className="btn btn-red" href="/admin/notes/export">
        Download CSV
      </Link>
    </div>
  );
}
