import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = { title: "Accessibility" };

export default function AccessibilityPage() {
  return (
    <section className="section">
      <div className="wrap prose">
        <PageHeader
          kicker="Accessibility"
          title="How the page is built to be read"
          lede="Clinic red on white is the palette. Text is set in a sans for the body and a serif for headings."
        />
        <p>A skip link is the first control on every page. It moves focus to the main region.</p>
        <p>Forms use visible labels. Errors from a form are announced with role=alert. Successful saves use role=status.</p>
        <p>The emergency result uses white text on clinic red. The soon result uses a dark rust on a pale wash. The routine result uses ink on a warm gray. Waiting uses a dashed red border so it is not mistaken for a finished band.</p>
        <p>Focus rings are clinic red and offset from the control. The desk navigation marks the current page with aria-current.</p>
        <p>The product does not rely on color alone. Each band also prints the words Emergency, Soon, Routine, or Waiting.</p>
        <p>If a page is hard to use, write via the contact form and name the screen.</p>
      </div>
    </section>
  );
}
