import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { hasPermission } from "@/lib/permissions";
import { notesCsv } from "@/lib/notes-csv";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role.name === "USER" || !hasPermission(user, "notes.export")) {
    return new NextResponse("Forbidden", { status: 403 });
  }
  const body = await notesCsv({});
  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": "attachment; filename=\"urgency-notes.csv\"",
      "Cache-Control": "no-store",
    },
  });
}
