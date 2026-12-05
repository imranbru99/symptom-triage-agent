import type { Job } from "@prisma/client";
import { JOB_URGENCY_CLASSIFY } from "@/lib/constants";
import { prisma } from "@/lib/prisma";
import { deskSettings } from "@/lib/settings";
import { classifyNote } from "@/lib/urgency-run";

export async function enqueueJob(type: string, payload: unknown, runAt = new Date()) {
  return prisma.job.create({
    data: {
      type,
      payload: JSON.stringify(payload ?? {}),
      status: "pending",
      runAt,
    },
  });
}

async function recoverStalled() {
  const cutoff = new Date(Date.now() - 10 * 60 * 1000);
  await prisma.job.updateMany({
    where: { status: "running", startedAt: { lt: cutoff } },
    data: { status: "pending", lastError: "Recovered after a stalled run." },
  });
}

async function runClassify(job: Job) {
  let payload: { noteId?: string } = {};
  try {
    payload = JSON.parse(job.payload || "{}") as { noteId?: string };
  } catch {
    throw new Error("Job payload was not valid JSON.");
  }
  if (payload.noteId) {
    const result = await classifyNote(payload.noteId);
    return result.summary;
  }
  const waiting = await prisma.symptomNote.findMany({
    where: { classified: false },
    select: { id: true },
    orderBy: { createdAt: "asc" },
  });
  const parts: string[] = [];
  for (const row of waiting) {
    const result = await classifyNote(row.id);
    parts.push(result.summary);
  }
  return parts.length > 0 ? parts.join(" | ").slice(0, 1000) : "No unclassified notes.";
}

async function handleJob(job: Job) {
  if (job.type === JOB_URGENCY_CLASSIFY) return runClassify(job);
  throw new Error(`Unknown job type ${job.type}.`);
}

export async function processPendingJobs() {
  await recoverStalled();
  const settings = await deskSettings();
  if (!settings.triageEnabled) {
    const waiting = await prisma.job.count({ where: { status: "pending", type: JOB_URGENCY_CLASSIFY } });
    await prisma.job.updateMany({
      where: { status: "pending", type: JOB_URGENCY_CLASSIFY },
      data: { lastError: "Waiting. triageEnabled is off." },
    });
    return { processed: 0, failed: 0, classified: 0, deferred: waiting, seen: waiting };
  }

  const jobs = await prisma.job.findMany({
    where: { status: "pending", runAt: { lte: new Date() } },
    orderBy: { createdAt: "asc" },
    take: 50,
  });
  let processed = 0;
  let failed = 0;
  let classified = 0;
  for (const job of jobs) {
    const claimed = await prisma.job.updateMany({
      where: { id: job.id, status: "pending" },
      data: { status: "running", startedAt: new Date(), attempts: { increment: 1 } },
    });
    if (claimed.count === 0) continue;
    try {
      const summary = await handleJob(job);
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "completed", finishedAt: new Date(), lastError: null, result: summary },
      });
      processed += 1;
      if (job.type === JOB_URGENCY_CLASSIFY) classified += 1;
    } catch (error) {
      const current = await prisma.job.findUnique({ where: { id: job.id } });
      const attempts = current?.attempts ?? 1;
      const giveUp = attempts >= 3;
      const message = error instanceof Error ? error.message : "Job failed.";
      await prisma.job.update({
        where: { id: job.id },
        data: {
          status: giveUp ? "failed" : "pending",
          lastError: message.slice(0, 500),
          finishedAt: giveUp ? new Date() : null,
          result: null,
        },
      });
      failed += 1;
    }
  }
  return { processed, failed, classified, deferred: 0, seen: jobs.length };
}
