import { PageHeader } from "@/components/page-header";
import { ProfileForms } from "@/components/profile-forms";
import { requireReporter } from "@/lib/auth";

export default async function DeskProfilePage() {
  const user = await requireReporter();
  return (
    <div className="stack">
      <PageHeader kicker="Profile" title="Your account" lede={user.email} />
      <ProfileForms user={user} />
    </div>
  );
}
