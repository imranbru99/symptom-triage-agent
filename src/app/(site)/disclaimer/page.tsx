import type { Metadata } from "next";
import { Disclaimer } from "@/components/disclaimer";
import { PageHeader } from "@/components/page-header";
import { NOT_A_DIAGNOSIS } from "@/lib/constants";

export const metadata: Metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <section className="section">
      <div className="wrap stack">
        <PageHeader kicker="Disclaimer" title="Not a diagnosis" lede={NOT_A_DIAGNOSIS} />
        <Disclaimer />
        <div className="prose">
          <p>Urgency Desk does not examine you. It does not read images of a body. It does not suggest a medicine, an amount, or a sequence of actions.</p>
          <p>The emergency band is a phrase match plus one instruction: call local emergency services. That instruction is the end of the page.</p>
          <p>The soon band means the words matched the soon list, including fever together with rash. The routine band means they did not. Neither band is a clearance to wait, and neither band is a finding.</p>
          <p>Use the desk as a record of what you typed and which list it hit. For anything you are worried about, contact a clinician or local emergency services yourself.</p>
        </div>
      </div>
    </section>
  );
}
