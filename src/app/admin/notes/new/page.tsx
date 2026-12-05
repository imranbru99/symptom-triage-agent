import { NoteForm } from "@/components/note-form";
import { PageHeader } from "@/components/page-header";
import { requirePermission } from "@/lib/auth";

export default async function AdminNewNotePage() {
  await requirePermission("notes.write");
  return (
    <div className="stack">
      <PageHeader kicker="New note" title="Record words for the sorter" lede="The result will be a band. It will not be a treatment." />
      <NoteForm />
    </div>
  );
}
