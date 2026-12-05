import { ActionForm } from "@/components/action-form";
import { Flash } from "@/components/flash";
import { PageHeader } from "@/components/page-header";
import { SubmitButton } from "@/components/submit-button";
import { requirePermission } from "@/lib/auth";
import { featuresToText, money } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { deletePlanAction, savePlanAction } from "@/server/content-actions";

export default async function PricingAdminPage({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  await requirePermission("content.manage");
  const query = await searchParams;
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <PageHeader kicker="Plans" title="Pricing" lede="Prices are for the software. They are not fees for care." />
      <Flash notice={query.notice} />
      {plans.map((plan) => (
        <ActionForm key={plan.id} action={savePlanAction} className="stack card">
          <input type="hidden" name="id" value={plan.id} />
          <h2>
            {plan.name} · {money(plan.priceCents)}
          </h2>
          <label>
            <span>Name</span>
            <input name="name" defaultValue={plan.name} required />
          </label>
          <label>
            <span>Price in dollars</span>
            <input name="price" type="number" min="0" step="0.01" defaultValue={(plan.priceCents / 100).toFixed(2)} required />
          </label>
          <label>
            <span>Interval</span>
            <input name="interval" defaultValue={plan.interval} />
          </label>
          <label>
            <span>Description</span>
            <textarea name="description" defaultValue={plan.description} required />
          </label>
          <label>
            <span>Features, one per line</span>
            <textarea name="features" defaultValue={featuresToText(plan.features)} />
          </label>
          <label>
            <span>Sort</span>
            <input name="sortOrder" type="number" defaultValue={plan.sortOrder} />
          </label>
          <label className="check">
            <input type="checkbox" name="highlighted" defaultChecked={plan.highlighted} /> Highlight
          </label>
          <SubmitButton>Save plan</SubmitButton>
        </ActionForm>
      ))}
      <ActionForm action={savePlanAction} className="stack card">
        <h2>New plan</h2>
        <label>
          <span>Name</span>
          <input name="name" required />
        </label>
        <label>
          <span>Price in dollars</span>
          <input name="price" type="number" min="0" step="0.01" defaultValue="0" required />
        </label>
        <label>
          <span>Interval</span>
          <input name="interval" defaultValue="month" />
        </label>
        <label>
          <span>Description</span>
          <textarea name="description" required />
        </label>
        <label>
          <span>Features, one per line</span>
          <textarea name="features" />
        </label>
        <label>
          <span>Sort</span>
          <input name="sortOrder" type="number" defaultValue={plans.length + 1} />
        </label>
        <label className="check">
          <input type="checkbox" name="highlighted" /> Highlight
        </label>
        <SubmitButton>Add plan</SubmitButton>
      </ActionForm>
      {plans.map((plan) => (
        <form key={`del-${plan.id}`} action={deletePlanAction}>
          <input type="hidden" name="id" value={plan.id} />
          <button className="btn btn-small" type="submit">
            Delete {plan.name}
          </button>
        </form>
      ))}
    </div>
  );
}
