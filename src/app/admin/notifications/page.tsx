import { ActionForm } from "@/components/action-form";
import { Flash } from "@/components/flash";
import { PageHeader } from "@/components/page-header";
import { SubmitButton } from "@/components/submit-button";
import { requirePermission } from "@/lib/auth";
import { dateTime } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { markAllNotificationsReadAction } from "@/server/account-actions";
import { deleteNotificationAction, sendNotificationAction } from "@/server/content-actions";

export default async function AdminNotificationsPage({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  const actor = await requirePermission("notifications.manage");
  const query = await searchParams;
  const [users, notes] = await Promise.all([
    prisma.user.findMany({ orderBy: { name: "asc" } }),
    prisma.notification.findMany({ include: { user: true }, orderBy: { createdAt: "desc" }, take: 40 }),
  ]);
  return (
    <div className="stack">
      <PageHeader kicker="Alerts" title="Notifications" lede="In-app messages only. The desk does not send SMS." />
      <Flash notice={query.notice} />
      <ActionForm action={sendNotificationAction} className="stack card">
        <label>
          <span>Person</span>
          <select name="userId" defaultValue={actor.id}>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name} · {user.email}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Title</span>
          <input name="title" required />
        </label>
        <label>
          <span>Message</span>
          <textarea name="body" required />
        </label>
        <label>
          <span>Link, optional</span>
          <input name="href" placeholder="/admin/notes" />
        </label>
        <SubmitButton>Send</SubmitButton>
      </ActionForm>
      <form action={markAllNotificationsReadAction}>
        <button className="btn btn-small" type="submit">
          Mark mine read
        </button>
      </form>
      {notes.map((note) => (
        <article key={note.id} className="card stack">
          <p className="fine">
            {dateTime(note.createdAt)} · {note.user.name} · {note.read ? "read" : "new"}
          </p>
          <h2>{note.title}</h2>
          <p>{note.body}</p>
          <form action={deleteNotificationAction}>
            <input type="hidden" name="id" value={note.id} />
            <button className="btn btn-small" type="submit">
              Delete
            </button>
          </form>
        </article>
      ))}
    </div>
  );
}
