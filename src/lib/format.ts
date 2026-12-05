import { APP_ZONE } from "@/lib/constants";

export function money(cents: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
}

export function longDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: APP_ZONE }).format(date);
}

export function dateTime(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: APP_ZONE,
  }).format(date);
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function parseFeatures(raw: string) {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.every((item) => typeof item === "string")) return parsed;
  } catch {
    return raw
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
  }
  return [];
}

export function featuresToText(raw: string) {
  return parseFeatures(raw).join("\n");
}

export function safeNextPath(value: string, fallback: string) {
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\") || value.includes("\n")) return fallback;
  if (value.startsWith("/api") || value.startsWith("/login") || value.startsWith("/register")) return fallback;
  return value;
}

export function excerpt(text: string, max = 110) {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean;
}

export function noteCode(id: string) {
  return `UD-${id.slice(-6).toUpperCase()}`;
}

export function one(value: string | string[] | undefined) {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}
