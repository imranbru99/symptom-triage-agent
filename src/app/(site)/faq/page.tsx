import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = { title: "Questions" };

const items = [
  ["Is this a diagnosis?", "No. The home page and every result say so. The desk only sorts words you typed."],
  ["Will it tell me what to take?", "No. There are no doses, medicines, or procedures anywhere in the result."],
  ["What if I type chest pain?", "The band is emergency and the page says to call local emergency services. The same is true for trouble breathing, severe bleeding, and face droop."],
  ["What if I type fever and rash?", "That pair is soon. The page says to contact a clinician the same day."],
  ["What if I only type fever?", "Fever alone is routine, unless another soon phrase such as high fever is also there."],
  ["What if sorting is paused?", "triageEnabled off leaves the note as Waiting. A URGENCY_CLASSIFY job stays pending until the flag is on."],
  ["Can staff delete users?", "No. Only an administrator with users.delete can delete an account, and not their own."],
  ["Can staff edit roles?", "No. Role screens redirect staff to the forbidden page."],
  ["Does the desk call emergency services for me?", "No. The emergency result tells you to call. The product does not dial."],
];

export default function FaqPage() {
  return (
    <section className="section">
      <div className="wrap stack">
        <PageHeader kicker="Questions" title="Straight answers" lede="The short version of what the desk will and will not do." />
        {items.map(([q, a]) => (
          <article key={q} className="card stack">
            <h2>{q}</h2>
            <p>{a}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
