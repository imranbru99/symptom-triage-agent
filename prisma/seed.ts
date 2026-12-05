import { mkdir } from "node:fs/promises";
import path from "node:path";
import { JOB_URGENCY_CLASSIFY, PERMISSIONS, STAFF_DENIED, USER_PERMISSIONS } from "../src/lib/constants";
import { loadEnv } from "../src/lib/load-env";

loadEnv();

function daysAgo(days: number, hour = 9) {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - days);
  date.setUTCHours(hour, 15, 0, 0);
  return date;
}

const posts = [
  {
    slug: "how-the-desk-sorts-a-note",
    title: "How the desk sorts a note",
    excerpt: "A typed sentence becomes emergency, soon, or routine, and the page stops there.",
    authorName: "Urgency Desk",
    publishedAt: daysAgo(6, 10),
    content: `Urgency Desk stores the symptoms you type and hands that text to a job named URGENCY_CLASSIFY.

The job looks for four emergency phrases first: chest pain, trouble breathing, severe bleeding, and face droop. If one of those is present, the note is emergency. The result says to call local emergency services. That is the whole emergency result.

If those phrases are absent, the job checks the soon list. Fever and rash in the same note are soon. A handful of other phrases, such as high fever or stiff neck, are soon on their own. Fever without rash stays routine unless another soon phrase is also there.

Everything else is routine. The guidance sentence says to plan a routine visit and repeats that this is not a diagnosis.

The desk does not add a medicine, an amount, or a procedure after the band. The stamp is the product.`,
  },
  {
    slug: "what-an-emergency-phrase-does",
    title: "What an emergency phrase does",
    excerpt: "Four phrases flip the page to a single instruction: call local emergency services.",
    authorName: "Urgency Desk",
    publishedAt: daysAgo(4, 11),
    content: `The emergency list is short on purpose.

Chest pain, trouble breathing, severe bleeding, and face droop each force the emergency band, even if the same note also contains a soon keyword. The page heading is call local emergency services. The desk does not place the call, and it does not store a regional phone number, because the right service depends on where you are.

The matcher uses contains. It does not understand the word no. A sentence that includes chest pain is emergency even when the writer is denying it. That limit is printed on the method page so the stamp is not mistaken for a reading of intent.

After the heading, the note shows the original words and the disclaimer. There is no second screen.`,
  },
  {
    slug: "the-triage-enabled-flag",
    title: "The triageEnabled flag",
    excerpt: "When the flag is off, URGENCY_CLASSIFY waits and the note stays unsorted.",
    authorName: "Urgency Desk",
    publishedAt: daysAgo(2, 8),
    content: `triageEnabled lives in the settings table. Administrators and staff who can manage settings can turn it off.

While it is off, saving a note still queues URGENCY_CLASSIFY, but the runner leaves that job pending. The note shows Waiting instead of emergency, soon, or routine. Turning the flag back on and running pending jobs stamps whatever is waiting.

Staff can run that queue. Staff cannot edit roles, and staff cannot delete users. Those two keys are kept on the administrator role even if someone tries to clear them.

The flag does not change the phrase lists. It only decides whether the job is allowed to write a band.`,
  },
];

async function main() {
  const { hash } = await import("bcryptjs");
  const { prisma } = await import("../src/lib/prisma");
  const { enqueueJob, processPendingJobs } = await import("../src/lib/jobs");
  const { saveUpload } = await import("../src/lib/uploads");

  await prisma.symptomNote.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.job.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.user.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.permission.deleteMany();

  await prisma.permission.createMany({
    data: PERMISSIONS.map(([key, description]) => ({ key, description })),
  });
  const permissions = await prisma.permission.findMany();
  const byKey = Object.fromEntries(permissions.map((permission) => [permission.key, permission.id]));

  async function makeRole(name: string, description: string, keys: string[]) {
    const role = await prisma.role.create({ data: { name, description, system: true } });
    await prisma.rolePermission.createMany({
      data: keys.map((key) => ({ roleId: role.id, permissionId: byKey[key] })),
    });
    return role;
  }

  const adminRole = await makeRole(
    "ADMIN",
    "Full desk access, including roles and user deletion.",
    PERMISSIONS.map(([key]) => key),
  );
  const staffRole = await makeRole(
    "STAFF",
    "Runs notes and jobs. Cannot edit roles or delete users.",
    PERMISSIONS.map(([key]) => key).filter((key) => !STAFF_DENIED.has(key)),
  );
  const userRole = await makeRole("USER", "Records symptom notes and reads their own results.", [...USER_PERMISSIONS]);

  const [adminHash, staffHash, userHash] = await Promise.all([
    hash("Admin12345!", 10),
    hash("Staff12345!", 10),
    hash("User12345!", 10),
  ]);

  const admin = await prisma.user.create({
    data: {
      email: "admin@urgencydesk.test",
      name: "Nabila Karim",
      title: "Desk administrator",
      phone: "555-0140",
      passwordHash: adminHash,
      roleId: adminRole.id,
    },
  });
  await prisma.user.create({
    data: {
      email: "staff@urgencydesk.test",
      name: "Helen Cho",
      title: "Desk clerk",
      phone: "555-0148",
      passwordHash: staffHash,
      roleId: staffRole.id,
    },
  });
  const person = await prisma.user.create({
    data: {
      email: "user@urgencydesk.test",
      name: "Samir Adeyemi",
      title: "Account holder",
      phone: "555-0172",
      passwordHash: userHash,
      roleId: userRole.id,
    },
  });

  await prisma.setting.createMany({
    data: [
      { key: "productName", value: "Urgency Desk" },
      { key: "supportEmail", value: "me@imrandev.bd" },
      { key: "triageEnabled", value: "true" },
    ],
  });

  const emergency = await prisma.symptomNote.create({
    data: {
      text: "Sudden chest pain while I was sitting at the kitchen table.",
      authorId: person.id,
      createdAt: daysAgo(1, 8),
    },
  });
  const routine = await prisma.symptomNote.create({
    data: {
      text: "A scratchy throat since yesterday and I feel tired after work.",
      authorId: person.id,
      createdAt: daysAgo(3, 18),
    },
  });
  await enqueueJob(JOB_URGENCY_CLASSIFY, { noteId: emergency.id });
  await enqueueJob(JOB_URGENCY_CLASSIFY, { noteId: routine.id });
  await processPendingJobs();

  const emergencyRow = await prisma.symptomNote.findUnique({ where: { id: emergency.id } });
  const routineRow = await prisma.symptomNote.findUnique({ where: { id: routine.id } });
  if (!emergencyRow?.classified || emergencyRow.urgency !== "emergency" || !emergencyRow.guidance.includes("Call local emergency services")) {
    throw new Error("Seed did not classify the emergency note.");
  }
  if (!routineRow?.classified || routineRow.urgency !== "routine") {
    throw new Error("Seed did not classify the routine note.");
  }
  const emergencyCount = await prisma.symptomNote.count({ where: { urgency: "emergency", classified: true } });
  const routineCount = await prisma.symptomNote.count({ where: { urgency: "routine", classified: true } });
  if (emergencyCount !== 1 || routineCount !== 1) {
    throw new Error(`Expected one emergency and one routine note, got ${emergencyCount} and ${routineCount}.`);
  }

  for (const post of posts) {
    await prisma.blogPost.create({
      data: { ...post, published: true },
    });
  }

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Priya Nandakumar",
        role: "Front office",
        company: "North Wharf Rooms",
        quote: "We paste the caller's own words and the desk stamps emergency, soon, or routine before anyone adds a comment.",
        sortOrder: 1,
      },
      {
        name: "Owen Blake",
        role: "Office manager",
        company: "Harbor Lane Practice",
        quote: "Fever plus rash landed on soon, and a scratchy throat stayed routine. That split is the whole product.",
        sortOrder: 2,
      },
      {
        name: "Lina Ortega",
        role: "Desk lead",
        company: "Red Stamp Cooperative",
        quote: "The red stamp says call local emergency services and then it stops. We wanted a sorter, not a treatment guide.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Reading room",
        priceCents: 0,
        interval: "month",
        description: "Public pages, the phrase lists, and the disclaimer.",
        features: JSON.stringify(["Phrase lists", "Journal", "Disclaimer on every public explanation"]),
        sortOrder: 1,
      },
      {
        name: "Personal desk",
        priceCents: 1800,
        interval: "month",
        description: "Record your own notes and download them.",
        features: JSON.stringify(["Unlimited notes", "In-app alerts", "CSV of your notes"]),
        highlighted: true,
        sortOrder: 2,
      },
      {
        name: "Shared desk",
        priceCents: 6400,
        interval: "month",
        description: "Staff seats, the job queue, and a full CSV. Staff still cannot edit roles or delete users.",
        features: JSON.stringify(["Staff seats", "URGENCY_CLASSIFY queue", "Audit log", "Full CSV"]),
        sortOrder: 3,
      },
    ],
  });

  await prisma.contactMessage.create({
    data: {
      name: "Maren Solt",
      email: "maren.solt@example.com",
      phone: "555-0199",
      company: "North Wharf Rooms",
      subject: "Question about the pause flag",
      body: "We want to know whether turning triageEnabled off keeps old stamps in place. We do not want the desk to rewrite a note that was already sorted.",
    },
  });

  const storedName = "desk-card.txt";
  const bytes = Buffer.from(
    "Urgency Desk\nSorts typed symptoms into emergency, soon, or routine.\nNot a diagnosis. No treatment, doses, or procedures.\n",
    "utf8",
  );
  await mkdir(path.join(process.cwd(), "storage", "uploads"), { recursive: true });
  await saveUpload(storedName, bytes);
  const asset = await prisma.mediaAsset.create({
    data: {
      filename: "desk-card.txt",
      storedName,
      mimeType: "text/plain",
      url: "pending",
      size: bytes.length,
      alt: "Plain-text card describing Urgency Desk",
      uploadedById: admin.id,
    },
  });
  await prisma.mediaAsset.update({
    where: { id: asset.id },
    data: { url: `/api/media/${asset.id}` },
  });

  await prisma.auditLog.create({
    data: {
      actorId: admin.id,
      action: "seed.complete",
      entity: "Setting",
      meta: JSON.stringify({ triageEnabled: true, notes: 2 }),
    },
  });

  console.log("Seeded Urgency Desk with one emergency note and one routine note.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    const { prisma } = await import("../src/lib/prisma");
    await prisma.$disconnect();
  });
