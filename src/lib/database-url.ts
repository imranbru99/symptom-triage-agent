import path from "node:path";

export function resolveDatabaseUrl() {
  const raw = process.env.DATABASE_URL?.trim() || "file:./dev.db";
  if (raw.startsWith("file:./") || raw.startsWith("file:../")) {
    const relative = raw.slice("file:".length);
    const absolute = path.resolve(process.cwd(), "prisma", relative).replace(/\\/g, "/");
    return `file:${absolute}`;
  }
  return raw;
}
