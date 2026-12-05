import { NoteForm } from "@/components/note-form";
import { PageHeader } from "@/components/page-header";

export default function NewNotePage() {
  return (
    <div className="stack">
      <PageHeader
        kicker="New note"
        title="Type the symptoms"
        lede="The desk will sort the words. It will not suggest treatment, a dose, or a procedure."
      />
      <NoteForm />
    </div>
  );
}
