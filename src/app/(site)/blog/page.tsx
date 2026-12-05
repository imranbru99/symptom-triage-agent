import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { longDate } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Journal" };

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });
  return (
    <section className="section">
      <div className="wrap stack">
        <PageHeader kicker="Journal" title="Notes on the desk" lede="Essays about sorting, the flag, and the limits of the stamp." />
        {posts.map((post) => (
          <article key={post.id} className="card stack">
            <p className="fine">{post.publishedAt ? longDate(post.publishedAt) : "Draft"} · {post.authorName}</p>
            <h2>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
