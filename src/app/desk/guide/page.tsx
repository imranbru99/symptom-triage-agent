import Link from "next/link";
import { Disclaimer } from "@/components/disclaimer";
import { PageHeader } from "@/components/page-header";
import { EMERGENCY_PHRASES, SOON_PAIR } from "@/lib/urgency";

export default function DeskGuidePage() {
  return (
    <div className="stack">
      <PageHeader
        kicker="Guide"
        title="How your result is chosen"
        lede="Read this before you record a note. The desk will not add a treatment afterward."
      />
      <Disclaimer />
      <article className="card stack">
        <h2>Emergency phrases</h2>
        <p>{EMERGENCY_PHRASES.join(", ")}. Any one of them shows the line: call local emergency services.</p>
      </article>
      <article className="card stack">
        <h2>Soon</h2>
        <p>
          {SOON_PAIR[0]} together with {SOON_PAIR[1]} is soon. Other soon phrases are listed on the public phrase page.
        </p>
        <Link href="/phrases">Open the phrase lists</Link>
      </article>
      <article className="card stack">
        <h2>Routine</h2>
        <p>If the lists miss, the note is a routine visit. That is still not a diagnosis.</p>
      </article>
    </div>
  );
}
