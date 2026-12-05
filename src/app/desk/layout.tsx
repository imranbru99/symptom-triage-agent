import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import { requireReporter } from "@/lib/auth";

export const metadata: Metadata = { title: "Your desk", robots: { index: false, follow: false } };

const items = [
  { href: "/desk", label: "Home", exact: true },
  { href: "/desk/notes", label: "Notes" },
  { href: "/desk/notes/new", label: "New note" },
  { href: "/desk/guide", label: "Guide" },
  { href: "/desk/export", label: "CSV" },
  { href: "/desk/notifications", label: "Alerts" },
  { href: "/desk/profile", label: "Profile" },
];

export default async function DeskLayout({ children }: { children: React.ReactNode }) {
  await requireReporter();
  return (
    <AppShell title="Your desk" items={items}>
      {children}
    </AppShell>
  );
}
