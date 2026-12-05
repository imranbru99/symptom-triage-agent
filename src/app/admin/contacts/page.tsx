import Link from "next/link";
import { Flash } from "@/components/flash";
import { PageHeader } from "@/components/page-header";
import { requirePermission } from "@/lib/auth";
import { dateTime, excerpt } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export default async function ContactsPage({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  await requirePermission("messages.read");
  const query = await searchParams;
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="stack">
      <PageHeader kicker="Messages" title="Contact form" />
      <Flash notice={query.notice} />
      {messages.length === 0 ? <p className="card">No messages yet.</p> : null}
      {messages.map((message) => (
        <article key={message.id} className="card stack">
          <p className="fine">{dateTime(message.createdAt)} · {message.email}</p>
          <h2>
            <Link href={`/admin/contacts/${message.id}`}>{message.subject}</Link>
          </h2>
          <p>{excerpt(message.body, 180)}</p>
        </article>
      ))}
    </div>
  );
}
