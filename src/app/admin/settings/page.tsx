import { ActionForm } from "@/components/action-form";
import { Flash } from "@/components/flash";
import { PageHeader } from "@/components/page-header";
import { SubmitButton } from "@/components/submit-button";
import { requirePermission } from "@/lib/auth";
import { deskSettings } from "@/lib/settings";
import { saveSettingsAction } from "@/server/admin-actions";

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  await requirePermission("settings.manage");
  const query = await searchParams;
  const settings = await deskSettings();
  return (
    <div className="stack">
      <PageHeader
        kicker="Settings"
        title="Desk flag"
        lede="triageEnabled is the switch for URGENCY_CLASSIFY. Off means new notes stay unsorted."
      />
      <Flash notice={query.notice} />
      <ActionForm action={saveSettingsAction} className="stack card">
        <label>
          <span>Product name</span>
          <input name="productName" defaultValue={settings.productName} />
        </label>
        <label>
          <span>Support email</span>
          <input name="supportEmail" type="email" defaultValue={settings.supportEmail} />
        </label>
        <label className="check">
          <input type="checkbox" name="triageEnabled" defaultChecked={settings.triageEnabled} />
          triageEnabled — sort notes when jobs run
        </label>
        <SubmitButton>Save settings</SubmitButton>
      </ActionForm>
    </div>
  );
}
