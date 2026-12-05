import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = { title: "Features" };

const features = [
  ["Typed notes", "You record symptoms as text. The desk stores that text with the band the job assigns."],
  ["Four emergency phrases", "Chest pain, trouble breathing, severe bleeding, and face droop always outrank every other keyword."],
  ["Soon list", "A published list, including fever together with rash, marks a note for a same-day clinician contact."],
  ["Routine default", "If none of the lists match, the note is routine. The page still says this is not a diagnosis."],
  ["URGENCY_CLASSIFY", "Each new note queues a job. The job writes the band only while triageEnabled is on."],
  ["Pause flag", "Turn triageEnabled off and waiting notes stay unsorted until the flag is on and the job runs."],
  ["Roles", "Administrators manage roles and can delete users. Staff cannot do either."],
  ["CSV", "People download their own notes. Staff and administrators with export permission download the full desk."],
  ["Audit", "Sign-in, note sorting, role edits, and setting changes land in the audit log."],
];

export default function FeaturesPage() {
  return (
    <section className="section">
      <div className="wrap stack">
        <PageHeader
          kicker="Features"
          title="What the desk actually does"
          lede="Every feature stops at a band. None of them produce a treatment, a dose, or a procedure."
        />
        <div className="grid-3">
          {features.map(([title, body]) => (
            <article key={title} className="card stack">
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
