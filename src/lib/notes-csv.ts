import type { Prisma } from "@prisma/client";
import { csvRow } from "@/lib/csv";
import { prisma } from "@/lib/prisma";

export async function notesCsv(where: Prisma.SymptomNoteWhereInput) {
  const notes = await prisma.symptomNote.findMany({
    where,
    include: { author: true },
    orderBy: { createdAt: "desc" },
  });
  const lines = [
    csvRow(["id", "createdAt", "author", "email", "urgency", "classified", "matched", "text", "guidance"]),
  ];
  for (const note of notes) {
    lines.push(
      csvRow([
        note.id,
        note.createdAt.toISOString(),
        note.author.name,
        note.author.email,
        note.classified ? note.urgency : "waiting",
        note.classified ? "yes" : "no",
        note.matched,
        note.text,
        note.guidance,
      ]),
    );
  }
  return lines.join("\n");
}
