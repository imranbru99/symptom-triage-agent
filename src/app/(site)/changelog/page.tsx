import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = { title: "Changelog" };

export default function ChangelogPage() {
  return (
    <section className="section">
      <div className="wrap stack">
        <PageHeader kicker="Changelog" title="Version 1.0.0" lede="The first desk: phrase bands, a job, and a hard stop." />
        <article className="card stack">
          <h2>Sorting</h2>
          <p>Emergency phrases are chest pain, trouble breathing, severe bleeding, and face droop. The result says to call local emergency services.</p>
          <p>Soon includes the fever + rash pair and a fixed keyword list. Everything else is routine.</p>
        </article>
        <article className="card stack">
          <h2>Desk</h2>
          <p>URGENCY_CLASSIFY writes the band while triageEnabled is on. Staff cannot edit roles or delete users. Notes export to CSV.</p>
        </article>
        <article className="card stack">
          <h2>Limits shipped on purpose</h2>
          <p>No treatment, doses, or procedures. Failed pages stay on their own address. The matcher does not understand negation.</p>
        </article>
      </div>
    </section>
  );
}
