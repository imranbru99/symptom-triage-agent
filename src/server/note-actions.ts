"use server";

import { redirect } from "next/navigation";
import { audit } from "@/lib/audit";
import { homeFor, requirePermission, requireUser } from "@/lib/auth";
import { field, firstIssue } from "@/lib/form";
import { hasPermission } from "@/lib/permissions";
import { JOB_URGENCY_CLASSIFY } from "@/lib/constants";
import { enqueueJob, processPendingJobs } from "@/lib/jobs";
import type { ActionState } from "@/lib/notices";
import { prisma } from "@/lib/prisma";
import { noteSchema } from "@/lib/validators";

export async function createNoteAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (field(formData, "company_website")) return { ok: "Note received." };
  const user = await requireUser();
  const canFile = user.role.name === "USER" || hasPermission(user, "notes.write");
  if (!canFile) redirect("/403");
  const parsed = noteSchema.safeParse({ text: field(formData, "text").replace(/\0/g, "") });
  if (!parsed.success) return { error: firstIssue(parsed.error) };
  const note = await prisma.symptomNote.create({
    data: { text: parsed.data.text, authorId: user.id },
  });
  await audit({
    actorId: user.id,
    action: "note.create",
    entity: "SymptomNote",
    entityId: note.id,
  });
  await enqueueJob(JOB_URGENCY_CLASSIFY, { noteId: note.id });
  await processPendingJobs();
  const fresh = await prisma.symptomNote.findUnique({ where: { id: note.id } });
  const base = homeFor(user.role.name) === "/desk" ? "/desk/notes" : "/admin/notes";
  const notice = fresh?.classified ? "note-sorted" : "note-paused";
  redirect(`${base}/${note.id}?notice=${notice}`);
}

export async function deleteNoteAction(formData: FormData) {
  const user = await requireUser();
  if (field(formData, "confirm") !== "yes") {
    const back = field(formData, "back") || homeFor(user.role.name);
    redirect(`${back}?error=forbidden`);
  }
  const id = field(formData, "id");
  const note = await prisma.symptomNote.findUnique({ where: { id } });
  const desk = user.role.name !== "USER";
  if (!note) redirect(desk ? "/admin/notes?error=missing" : "/desk/notes?error=missing");
  const allowed = note.authorId === user.id || (desk && hasPermission(user, "notes.manage"));
  if (!allowed) redirect("/403");
  await prisma.symptomNote.delete({ where: { id } });
  await audit({ actorId: user.id, action: "note.delete", entity: "SymptomNote", entityId: id });
  redirect(desk ? "/admin/notes?notice=note-deleted" : "/desk/notes?notice=note-deleted");
}

export async function reclassifyNoteAction(formData: FormData) {
  const user = await requirePermission("jobs.manage");
  const id = field(formData, "id");
  const note = await prisma.symptomNote.findUnique({ where: { id } });
  if (!note) redirect("/admin/notes?error=missing");
  await prisma.symptomNote.update({
    where: { id },
    data: { classified: false, guidance: "", matched: "", classifiedAt: null },
  });
  await enqueueJob(JOB_URGENCY_CLASSIFY, { noteId: id });
  await processPendingJobs();
  await audit({ actorId: user.id, action: "note.reclassify", entity: "SymptomNote", entityId: id });
  const fresh = await prisma.symptomNote.findUnique({ where: { id } });
  redirect(`/admin/notes/${id}?notice=${fresh?.classified ? "note-sorted" : "note-paused"}`);
}
