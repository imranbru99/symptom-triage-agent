import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { requireReporter } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function DeskExportPage() {
  const user = await requireReporter();
  const count = await prisma.symptomNote.count({ where: { authorId: user.id } });
  return (
    <div className="stack">
      <PageHeader
        kicker="CSV"
        title="Download your notes"
        lede={`${count} note${count === 1 ? "" : "s"} will be included. Waiting notes are marked waiting rather than routine.`}
      />
      <p>The file has the text, the band, the matched phrases, and the guidance sentence. Guidance is the routing line, not a treatment.</p>
      <Link className="btn btn-red" href="/desk/notes/export">
        Download CSV
      </Link>
    </div>
  );
}
