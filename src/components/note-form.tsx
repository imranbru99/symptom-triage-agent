import { ActionForm } from "@/components/action-form";
import { Disclaimer } from "@/components/disclaimer";
import { SubmitButton } from "@/components/submit-button";
import { createNoteAction } from "@/server/note-actions";

export function NoteForm() {
  return (
    <ActionForm action={createNoteAction} className="stack card">
      <Disclaimer compact />
      <label>
        <span>Symptoms, in your own words</span>
        <textarea name="text" required minLength={8} maxLength={4000} placeholder="Type what you feel. The desk sorts phrases and then stops." />
      </label>
      <label className="hp">
        Company website
        <input name="company_website" tabIndex={-1} autoComplete="off" />
      </label>
      <SubmitButton>Sort this note</SubmitButton>
    </ActionForm>
  );
}
