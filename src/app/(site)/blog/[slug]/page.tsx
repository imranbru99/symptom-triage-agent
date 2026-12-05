import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Disclaimer } from "@/components/disclaimer";
import { Prose } from "@/components/prose";
import { longDate } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) return { title: "Journal" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) notFound();
  return (
    <section className="section">
      <div className="wrap stack">
        <p className="kicker">Journal</p>
        <h1>{post.title}</h1>
        <p className="fine">
          {post.authorName}
          {post.publishedAt ? ` · ${longDate(post.publishedAt)}` : ""}
        </p>
        <Prose text={post.content} />
        <Disclaimer />
      </div>
    </section>
  );
}
