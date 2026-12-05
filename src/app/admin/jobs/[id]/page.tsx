import { notFound } from "next/navigation";
import { Flash } from "@/components/flash";
import { PageHeader } from "@/components/page-header";
import { requirePermission } from "@/lib/auth";
import { dateTime } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { retryJobAction } from "@/server/admin-actions";

export default async function JobDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  await requirePermission("jobs.manage");
  const { id } = await params;
  const query = await searchParams;
  const job = await prisma.job.findUnique({ where: { id } });
  if (!job) notFound();
  return (
    <div className="stack">
      <PageHeader kicker={job.status} title={job.type} lede={`Attempts ${job.attempts}`} />
      <Flash notice={query.notice} error={query.error} />
      <dl className="card stack">
        <div>
          <dt className="fine">Created</dt>
          <dd>{dateTime(job.createdAt)}</dd>
        </div>
        <div>
          <dt className="fine">Started</dt>
          <dd>{job.startedAt ? dateTime(job.startedAt) : "—"}</dd>
        </div>
        <div>
          <dt className="fine">Finished</dt>
          <dd>{job.finishedAt ? dateTime(job.finishedAt) : "—"}</dd>
        </div>
        <div>
          <dt className="fine">Payload</dt>
          <dd>
            <code>{job.payload}</code>
          </dd>
        </div>
        <div>
          <dt className="fine">Result</dt>
          <dd>{job.result || "—"}</dd>
        </div>
        <div>
          <dt className="fine">Last error</dt>
          <dd>{job.lastError || "—"}</dd>
        </div>
      </dl>
      <form action={retryJobAction}>
        <input type="hidden" name="id" value={job.id} />
        <button className="btn" type="submit">
          Queue again
        </button>
      </form>
    </div>
  );
}
