import type { Metadata } from "next";
import { ActionForm } from "@/components/action-form";
import { PageHeader } from "@/components/page-header";
import { SubmitButton } from "@/components/submit-button";
import { site } from "@/lib/site";
import { contactAction } from "@/server/content-actions";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="section">
      <div className="wrap grid-2">
        <div className="stack">
          <PageHeader
            kicker="Contact"
            title="Write to the desk"
            lede="Questions about the product go to the desk. Do not send a symptom note here if you need a band. Sign in and record it."
          />
          <p>
            {site.author}
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <br />
            <a href={site.github}>{site.github}</a>
          </p>
        </div>
        <ActionForm action={contactAction} className="stack card">
          <label>
            <span>Name</span>
            <input name="name" required />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" required />
          </label>
          <label>
            <span>Phone</span>
            <input name="phone" />
          </label>
          <label>
            <span>Organization</span>
            <input name="company" />
          </label>
          <label>
            <span>Subject</span>
            <input name="subject" required />
          </label>
          <label>
            <span>Message</span>
            <textarea name="body" required minLength={20} />
          </label>
          <label className="hp">
            Company website
            <input name="company_website" tabIndex={-1} autoComplete="off" />
          </label>
          <SubmitButton>Send message</SubmitButton>
        </ActionForm>
      </div>
    </section>
  );
}
