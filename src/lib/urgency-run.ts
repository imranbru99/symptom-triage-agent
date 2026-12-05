import { audit } from "@/lib/audit";
import { notify } from "@/lib/notify";
import { prisma } from "@/lib/prisma";
import { deskSettings } from "@/lib/settings";
import { classifyUrgency } from "@/lib/urgency";

export async function classifyNote(noteId: string) {
  const settings = await deskSettings();
  if (!settings.triageEnabled) {
    return { skipped: true as const, summary: "triageEnabled is off." };
  }
  const note = await prisma.symptomNote.findUnique({
    where: { id: noteId },
    include: { author: { include: { role: true } } },
  });
  if (!note) throw new Error("Symptom note not found.");
  const scored = classifyUrgency(note.text);
  await prisma.symptomNote.update({
    where: { id: note.id },
    data: {
      urgency: scored.urgency,
      guidance: scored.guidance,
      matched: scored.matched.join(", "),
      classified: true,
      classifiedAt: new Date(),
    },
  });
  const href = note.author.role.name === "USER" ? `/desk/notes/${note.id}` : `/admin/notes/${note.id}`;
  const title =
    scored.urgency === "emergency"
      ? "Call local emergency services"
      : scored.urgency === "soon"
        ? "Note sorted to soon"
        : "Note sorted to routine";
  await notify(note.authorId, title, scored.guidance, href);
  await audit({
    actorId: note.authorId,
    action: "note.classify",
    entity: "SymptomNote",
    entityId: note.id,
    meta: { urgency: scored.urgency, matched: scored.matched },
  });
  const summary = `${scored.urgency}: ${scored.matched.join(", ") || "no soon or emergency phrase"}`;
  return { skipped: false as const, summary, scored };
}
