import type { Metadata } from "next";
import Link from "next/link";
import { Disclaimer } from "@/components/disclaimer";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = { title: "How it sorts" };

const steps = [
  ["You write", "A signed-in person types the symptoms in a single note. The desk does not rewrite the words."],
  ["A job is queued", "Saving the note creates a URGENCY_CLASSIFY job that carries the note id."],
  ["The flag is checked", "If triageEnabled is off, the job stays pending and the note shows Waiting."],
  ["Phrases are matched", "The job looks for the four emergency phrases first, then the soon list, including fever and rash together."],
  ["The page stops", "You see the band, the matched words, and the disclaimer. There is no next step inside the product."],
];

export default function HowPage() {
  return (
    <section className="section">
      <div className="wrap stack">
        <PageHeader
          kicker="How it sorts"
          title="From a sentence to a stamp"
          lede="The path is short on purpose. Sorting is the whole product."
        />
        <ol className="grid-2" style={{ padding: 0, listStyle: "none" }}>
          {steps.map(([title, body], index) => (
            <li key={title} className="card stack">
              <p className="kicker">0{index + 1}</p>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
        <Disclaimer />
        <Link className="btn" href="/method">
          Read the matching rules
        </Link>
      </div>
    </section>
  );
}
