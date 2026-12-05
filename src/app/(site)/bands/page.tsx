import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { UrgencyStamp } from "@/components/urgency-stamp";

export const metadata: Metadata = { title: "Bands" };

export default function BandsPage() {
  return (
    <section className="section">
      <div className="wrap stack">
        <PageHeader
          kicker="Bands"
          title="Emergency, soon, routine"
          lede="Each band is a label for the words in the note. It is not a diagnosis."
        />
        <article className="verdict verdict-emergency">
          <UrgencyStamp urgency="emergency" classified />
          <h2>Call local emergency services</h2>
          <p>Used when the note contains chest pain, trouble breathing, severe bleeding, or face droop. The page says to call and does not continue.</p>
        </article>
        <article className="verdict verdict-soon">
          <UrgencyStamp urgency="soon" classified />
          <h2>Contact a clinician the same day</h2>
          <p>Used when a soon keyword matches, including fever and rash in the same note. The page names the match and stops.</p>
        </article>
        <article className="verdict verdict-routine">
          <UrgencyStamp urgency="routine" classified />
          <h2>Routine visit</h2>
          <p>Used when the emergency phrases and the soon list are both absent. A scratchy throat with tiredness is the seeded example.</p>
        </article>
      </div>
    </section>
  );
}
