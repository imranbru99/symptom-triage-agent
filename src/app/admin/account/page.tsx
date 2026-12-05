import { PageHeader } from "@/components/page-header";
import { ProfileForms } from "@/components/profile-forms";
import { requireDesk } from "@/lib/auth";

export default async function AdminAccountPage() {
  const user = await requireDesk();
  return (
    <div className="stack">
      <PageHeader kicker="Account" title={user.name} lede={`${user.email} · ${user.role.name}`} />
      <ProfileForms user={user} />
    </div>
  );
}
