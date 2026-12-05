import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="wrap prose">
        <PageHeader
          kicker="Privacy"
          title="What the desk stores"
          lede="Symptom notes stay in the SQLite file for this installation. This build does not send them to a hospital system."
        />
        <p>An account stores your name, email, an optional title and phone, and a bcrypt hash of the password. The password itself is not kept.</p>
        <p>A symptom note stores the text you typed, the band, the matched phrases, and the guidance sentence. Guidance is a routing label. It is not a care record written by a clinician.</p>
        <p>A session cookie named ud_session holds a signed token. It is httpOnly. Signing uses jose. The server checks the token against your current role and session version.</p>
        <p>Contact messages store the fields you submit on the contact form. Audit rows store the action, the record, and a short JSON note. Media files you upload from the admin desk are stored on disk and served by id.</p>
        <p>To ask for a correction, email {site.author} at {site.email}. Administrators can delete a user only when that account has no symptom notes left.</p>
      </div>
    </section>
  );
}
