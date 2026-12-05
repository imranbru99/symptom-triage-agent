import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { money, parseFeatures } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Pricing" };

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <section className="section">
      <div className="wrap stack">
        <PageHeader
          kicker="Pricing"
          title="Software for the desk"
          lede="These are subscriptions for the sorting product. They are not fees for care, and they do not include treatment."
        />
        <div className="grid-3">
          {plans.map((plan) => (
            <article key={plan.id} className="card stack" style={plan.highlighted ? { borderTopColor: "#c81d25", background: "#fff6f6" } : undefined}>
              <p className="kicker">{plan.highlighted ? "Most used" : "Plan"}</p>
              <h2>{plan.name}</h2>
              <p className="display" style={{ fontSize: "2rem" }}>
                {money(plan.priceCents)}
                <span className="fine"> / {plan.interval}</span>
              </p>
              <p>{plan.description}</p>
              <ul>
                {parseFeatures(plan.features).map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <Link className="btn btn-red" href="/register">
          Open an account
        </Link>
      </div>
    </section>
  );
}
