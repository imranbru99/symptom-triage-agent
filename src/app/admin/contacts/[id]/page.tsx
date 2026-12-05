import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { requirePermission } from "@/lib/auth";
import { dateTime } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { deleteContactAction } from "@/server/content-actions";

export default async function ContactDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("messages.read");
  const { id } = await params;
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) notFound();
  return (
    <div className="stack">
      <PageHeader kicker={dateTime(message.createdAt)} title={message.subject} lede={`${message.name} · ${message.email}`} />
      <article className="card stack">
        {message.phone ? <p>Phone: {message.phone}</p> : null}
        {message.company ? <p>Organization: {message.company}</p> : null}
        <p style={{ whiteSpace: "pre-wrap" }}>{message.body}</p>
      </article>
      <form action={deleteContactAction}>
        <input type="hidden" name="id" value={message.id} />
        <button className="btn" type="submit">
          Delete message
        </button>
      </form>
    </div>
  );
}
