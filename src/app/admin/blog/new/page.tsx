import { PageHeader } from "@/components/page-header";
import { PostForm } from "@/components/post-form";
import { requirePermission } from "@/lib/auth";

export default async function NewPostPage() {
  await requirePermission("blog.manage");
  return (
    <div className="stack">
      <PageHeader kicker="Journal" title="New post" lede="Write about the desk. Do not add treatment, doses, or procedures." />
      <PostForm />
    </div>
  );
}
