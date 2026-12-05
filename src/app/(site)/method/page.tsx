import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { EMERGENCY_PHRASES, SOON_PAIR, SOON_PHRASES } from "@/lib/urgency";

export const metadata: Metadata = { title: "Method" };

export default function MethodPage() {
  return (
    <section className="section">
      <div className="wrap stack">
        <PageHeader
          kicker="Method"
          title="Contains, then stop"
          lede="The sorter lowercases the note, collapses spaces, and tests phrases with a simple contains check."
        />
        <div className="prose">
          <p>Emergency is tested first. If any emergency phrase is present, soon keywords in the same note are ignored. The guidance line is fixed text: call local emergency services, name the phrase, and state that this is not a diagnosis.</p>
          <p>
            Soon is next. The pair {SOON_PAIR.join(" and ")} must both appear. The other soon phrases match on their own. Fever without rash does not use the pair, so that note stays routine unless a separate soon phrase such as high fever is present.
          </p>
          <p>Routine is the remainder. The job still writes guidance, and that guidance says the note missed both lists.</p>
          <p>Negation is not understood. A sentence that contains chest pain is emergency even if the writer also typed the word no. The desk publishes that limit so nobody treats the stamp as a reading of intent.</p>
          <p>The job type is URGENCY_CLASSIFY. It writes urgency, the matched phrases, and guidance onto the SymptomNote row. It never writes a dose or a procedure, because those strings are not in the classifier.</p>
        </div>
        <p className="fine">Emergency phrases in force: {EMERGENCY_PHRASES.join(", ")}. Soon phrases: {SOON_PHRASES.join(", ")}.</p>
      </div>
    </section>
  );
}
