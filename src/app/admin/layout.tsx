import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import { requireDesk } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin desk", robots: { index: false, follow: false } };

const items = [
  { href: "/admin", label: "Home", exact: true },
  { href: "/admin/queue", label: "Waiting" },
  { href: "/admin/notes", label: "Notes" },
  { href: "/admin/notes/new", label: "New note" },
  { href: "/admin/export", label: "CSV" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/roles", label: "Roles" },
  { href: "/admin/permissions", label: "Permissions" },
  { href: "/admin/jobs", label: "Jobs" },
  { href: "/admin/audit", label: "Audit" },
  { href: "/admin/settings", label: "Settings" },
  { href: "/admin/notifications", label: "Alerts" },
  { href: "/admin/blog", label: "Journal" },
  { href: "/admin/contacts", label: "Messages" },
  { href: "/admin/testimonials", label: "Stories" },
  { href: "/admin/pricing", label: "Plans" },
  { href: "/admin/media", label: "Media" },
  { href: "/admin/account", label: "Account" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireDesk();
  return (
    <AppShell title="Admin desk" items={items}>
      {children}
    </AppShell>
  );
}
