import Link from "next/link";
import { Flash } from "@/components/flash";
import { PageHeader } from "@/components/page-header";
import { requirePermission } from "@/lib/auth";
import { dateTime } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { queueWaitingAction, runJobsAction } from "@/server/admin-actions";

export default async function JobsPage({ searchParams }: { searchParams: Promise<{ notice?: string; error?: string }> }) {
  await requirePermission("jobs.manage");
  const query = await searchParams;
  const jobs = await prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 50 });
  return (
    <div className="stack">
      <PageHeader kicker="Jobs" title="URGENCY_CLASSIFY" lede="Pending jobs sort notes only while triageEnabled is on. If the flag is off, they stay pending." />
      <Flash notice={query.notice} error={query.error} />
      <div className="cluster">
        <form action={runJobsAction}>
          <button className="btn btn-red" type="submit">
            Run pending jobs
          </button>
        </form>
        <form action={queueWaitingAction}>
          <button className="btn" type="submit">
            Queue a pass over waiting notes
          </button>
        </form>
      </div>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>When</th>
              <th>Type</th>
              <th>Status</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td>{dateTime(job.createdAt)}</td>
                <td>
                  <Link href={`/admin/jobs/${job.id}`}>{job.type}</Link>
                </td>
                <td>{job.status}</td>
                <td>{job.result || job.lastError || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
