import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { EMERGENCY_PHRASES, SOON_PAIR, SOON_PHRASES } from "@/lib/urgency";

export const metadata: Metadata = { title: "Phrases" };

export default function PhrasesPage() {
  return (
    <section className="section">
      <div className="wrap stack">
        <PageHeader
          kicker="Phrase lists"
          title="The words the desk watches"
          lede="These lists are the whole sorter. They are not a catalog of care."
        />
        <div className="grid-2">
          <article className="card stack">
            <h2>Emergency</h2>
            <p>Any one of these phrases sets the band to emergency and the page says to call local emergency services.</p>
            <ul>
              {EMERGENCY_PHRASES.map((phrase) => (
                <li key={phrase}>{phrase}</li>
              ))}
            </ul>
          </article>
          <article className="card stack">
            <h2>Soon</h2>
            <p>
              The pair {SOON_PAIR[0]} + {SOON_PAIR[1]} is soon. Each phrase below is also soon on its own.
            </p>
            <ul>
              <li>fever + rash</li>
              {SOON_PHRASES.map((phrase) => (
                <li key={phrase}>{phrase}</li>
              ))}
            </ul>
          </article>
        </div>
        <article className="card stack">
          <h2>Routine examples</h2>
          <p>These stay routine because they miss both lists: a scratchy throat, tiredness after work, fever without rash, and rash without fever.</p>
        </article>
      </div>
    </section>
  );
}
