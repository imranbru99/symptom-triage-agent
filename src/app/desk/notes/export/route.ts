import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { notesCsv } from "@/lib/notes-csv";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role.name !== "USER") {
    return new NextResponse("Sign in with your own account to download these notes.", { status: 401 });
  }
  const body = await notesCsv({ authorId: user.id });
  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": "attachment; filename=\"my-symptom-notes.csv\"",
      "Cache-Control": "no-store",
    },
  });
}
