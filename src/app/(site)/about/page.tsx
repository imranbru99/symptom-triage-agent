import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <section className="section">
      <div className="wrap stack">
        <PageHeader
          kicker="About"
          title="A sorting desk, not a clinic"
          lede="Urgency Desk exists so a person can keep the symptoms they typed and see which band those words match."
        />
        <div className="prose">
          <p>
            The desk was drawn for a white page and a clinic-red stamp. The stamp has three readings: emergency, soon, and routine. It does not write a diagnosis under the stamp, and it does not continue into treatment, doses, or procedures.
          </p>
          <p>
            Emergency is reserved for four phrases: chest pain, trouble breathing, severe bleeding, and face droop. When one of those is in the note, the result says to call local emergency services. The desk does not place the call and it does not name a regional number, because the right service depends on where you are.
          </p>
          <p>
            Soon comes from a published keyword list. Fever and rash together are the pair that people ask about first. Fever without rash, or rash without fever, stays routine unless another soon phrase is present.
          </p>
          <p>
            Accounts are split into administrator, staff, and the person who records notes. Staff can run the queue. Staff cannot edit roles or delete users.
          </p>
          <p>
            {site.name} is maintained by {site.author}. Write to <a href={`mailto:${site.email}`}>{site.email}</a> or visit{" "}
            <a href={site.github}>{site.github}</a>.
          </p>
        </div>
        <Link className="btn" href="/disclaimer">
          Read the disclaimer
        </Link>
      </div>
    </section>
  );
}
