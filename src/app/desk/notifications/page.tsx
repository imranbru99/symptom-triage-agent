import Link from "next/link";
import { Flash } from "@/components/flash";
import { PageHeader } from "@/components/page-header";
import { requireReporter } from "@/lib/auth";
import { dateTime } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { markAllNotificationsReadAction, markNotificationReadAction } from "@/server/account-actions";

export default async function DeskNotificationsPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string }>;
}) {
  const user = await requireReporter();
  const query = await searchParams;
  const notes = await prisma.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div className="stack">
      <PageHeader kicker="Alerts" title="What the desk sent you" />
      <Flash notice={query.notice} />
      <form action={markAllNotificationsReadAction}>
        <button className="btn btn-small" type="submit">
          Mark all read
        </button>
      </form>
      {notes.length === 0 ? <p className="card">No alerts yet.</p> : null}
      {notes.map((note) => (
        <article key={note.id} className="card stack">
          <p className="fine">{dateTime(note.createdAt)} {note.read ? "· read" : "· new"}</p>
          <h2>{note.title}</h2>
          <p>{note.body}</p>
          <div className="cluster">
            {note.href ? <Link href={note.href}>Open</Link> : null}
            {note.read ? null : (
              <form action={markNotificationReadAction}>
                <input type="hidden" name="id" value={note.id} />
                <input type="hidden" name="back" value="/desk/notifications" />
                <button className="btn btn-small" type="submit">
                  Mark read
                </button>
              </form>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
