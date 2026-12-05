import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <section className="section">
      <div className="wrap prose">
        <PageHeader
          kicker="Terms"
          title="Using Urgency Desk"
          lede="The product is a phrase sorter. It is not a medical service and it is not a substitute for calling local emergency services."
        />
        <p>If your note contains chest pain, trouble breathing, severe bleeding, or face droop, the result tells you to call local emergency services. You place that call yourself. The software does not contact a dispatcher.</p>
        <p>You will not receive a diagnosis, a dose, or a procedure from this desk. If you need care, use a clinician or your local emergency service. Do not wait on a software stamp.</p>
        <p>You are responsible for the words you type. The matcher uses contains, so a phrase still counts when the sentence also says no.</p>
        <p>Staff accounts may run notes, jobs, and content. They may not edit roles or delete users. Trying those actions returns the forbidden page.</p>
        <p>Plans listed on the pricing page are for the software. Paying for a plan, when billing is connected later, would not purchase clinical care. This local build does not charge a card.</p>
      </div>
    </section>
  );
}
