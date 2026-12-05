import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = { title: "When a page fails" };

export default function ServerErrorPage() {
  return (
    <section className="section">
      <div className="wrap stack">
        <PageHeader
          kicker="Page fault"
          title="When a screen cannot finish"
          lede="A failed render stays on the same address and shows an error screen. There is no separate server-fault URL."
        />
        <div className="prose">
          <p>If a page throws, you will see a short message and a control to try again. Notes already stored are not changed by that failure.</p>
          <p>The failure screen is not a symptom result. It does not assign emergency, soon, or routine, and it does not give treatment.</p>
          <p>If the failure repeats, sign in again or write through the contact page with the address you were opening.</p>
        </div>
        <Link className="btn" href="/contact">
          Contact the desk
        </Link>
      </div>
    </section>
  );
}
