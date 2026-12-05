import { notFound } from "next/navigation";
import { Flash } from "@/components/flash";
import { PageHeader } from "@/components/page-header";
import { PostForm } from "@/components/post-form";
import { requirePermission } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deletePostAction } from "@/server/content-actions";

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string }>;
}) {
  await requirePermission("blog.manage");
  const { id } = await params;
  const query = await searchParams;
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <div className="stack">
      <PageHeader kicker="Journal" title={post.title} />
      <Flash notice={query.notice} />
      <PostForm post={post} />
      <form action={deletePostAction}>
        <input type="hidden" name="id" value={post.id} />
        <button className="btn" type="submit">
          Delete post
        </button>
      </form>
    </div>
  );
}
