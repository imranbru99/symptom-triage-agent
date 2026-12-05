import { Disclaimer } from "@/components/disclaimer";
import { UrgencyStamp } from "@/components/urgency-stamp";
import { dateTime, noteCode } from "@/lib/format";

export function ResultPanel({
  note,
}: {
  note: {
    id: string;
    text: string;
    urgency: string;
    guidance: string;
    matched: string;
    classified: boolean;
    createdAt: Date;
    classifiedAt: Date | null;
    authorName?: string;
  };
}) {
  return (
    <div className="stack">
      <p className="fine">
        {noteCode(note.id)} · recorded {dateTime(note.createdAt)}
        {note.authorName ? ` · ${note.authorName}` : ""}
        {note.classifiedAt ? ` · sorted ${dateTime(note.classifiedAt)}` : ""}
      </p>
      {note.classified && note.urgency === "emergency" ? (
        <section className="verdict verdict-emergency">
          <p className="kicker">Emergency</p>
          <h2>Call local emergency services</h2>
          <p>{note.guidance}</p>
        </section>
      ) : null}
      {note.classified && note.urgency === "soon" ? (
        <section className="verdict verdict-soon">
          <p className="kicker">Soon</p>
          <h2>Contact a clinician the same day</h2>
          <p>{note.guidance}</p>
        </section>
      ) : null}
      {note.classified && note.urgency === "routine" ? (
        <section className="verdict verdict-routine">
          <p className="kicker">Routine</p>
          <h2>Routine visit</h2>
          <p>{note.guidance}</p>
        </section>
      ) : null}
      {!note.classified ? (
        <section className="verdict verdict-wait">
          <p className="kicker">Waiting</p>
          <h2>Not sorted yet</h2>
          <p>
            This note is waiting for a URGENCY_CLASSIFY job. Sorting runs only while triageEnabled is on. This is not a diagnosis.
          </p>
        </section>
      ) : null}
      <p>
        <UrgencyStamp urgency={note.urgency} classified={note.classified} />
        {note.classified ? (
          <span className="fine"> {note.matched ? `Matched: ${note.matched}` : "No emergency phrase and no soon keyword."}</span>
        ) : null}
      </p>
      <blockquote className="note-text">{note.text}</blockquote>
      <Disclaimer />
    </div>
  );
}
