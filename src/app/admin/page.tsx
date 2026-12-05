import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { requireDesk } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deskSettings } from "@/lib/settings";

export default async function AdminHome() {
  const user = await requireDesk();
  const [settings, emergency, soon, routine, waiting, jobs, users] = await Promise.all([
    deskSettings(),
    prisma.symptomNote.count({ where: { classified: true, urgency: "emergency" } }),
    prisma.symptomNote.count({ where: { classified: true, urgency: "soon" } }),
    prisma.symptomNote.count({ where: { classified: true, urgency: "routine" } }),
    prisma.symptomNote.count({ where: { classified: false } }),
    prisma.job.count({ where: { status: "pending" } }),
    prisma.user.count(),
  ]);
  const cards = [
    ["Emergency", emergency, "/admin/notes?urgency=emergency"],
    ["Soon", soon, "/admin/notes?urgency=soon"],
    ["Routine", routine, "/admin/notes?urgency=routine"],
    ["Waiting", waiting, "/admin/queue"],
    ["Pending jobs", jobs, "/admin/jobs"],
    ["Accounts", users, "/admin/users"],
  ];
  return (
    <div className="stack">
      <PageHeader
        kicker={user.role.name}
        title={settings.productName}
        lede={
          settings.triageEnabled
            ? "triageEnabled is on. URGENCY_CLASSIFY will stamp new notes."
            : "triageEnabled is off. Notes stay unsorted until you turn the flag on and run jobs."
        }
      />
      <div className="grid-3">
        {cards.map(([label, value, href]) => (
          <Link key={label} href={String(href)} className="card stat" style={{ textDecoration: "none" }}>
            <span className="fine">{label}</span>
            <strong>{value}</strong>
          </Link>
        ))}
      </div>
      <p className="fine">Support mail for this desk: {settings.supportEmail}</p>
    </div>
  );
}
