import Link from "next/link";
import { Flash } from "@/components/flash";
import { PageHeader } from "@/components/page-header";
import { requirePermission } from "@/lib/auth";
import { longDate } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export default async function AdminBlogPage({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  await requirePermission("blog.manage");
  const query = await searchParams;
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <div className="stack">
      <PageHeader kicker="Journal" title="Posts" lede="Published posts appear on the public journal. They describe the sorter, not a treatment." />
      <Flash notice={query.notice} />
      <Link className="btn btn-red btn-small" href="/admin/blog/new">
        New post
      </Link>
      {posts.map((post) => (
        <article key={post.id} className="card stack">
          <p className="fine">{post.published ? "Published" : "Draft"} {post.publishedAt ? `· ${longDate(post.publishedAt)}` : ""}</p>
          <h2>
            <Link href={`/admin/blog/${post.id}`}>{post.title}</Link>
          </h2>
          <p>{post.excerpt}</p>
        </article>
      ))}
    </div>
  );
}
