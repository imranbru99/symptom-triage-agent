export const APP_ZONE = "Asia/Dhaka";

export const JOB_URGENCY_CLASSIFY = "URGENCY_CLASSIFY";

export const URGENCIES = ["emergency", "soon", "routine"] as const;
export type Urgency = (typeof URGENCIES)[number];

export const URGENCY_LABEL: Record<Urgency, string> = {
  emergency: "Emergency",
  soon: "Soon",
  routine: "Routine",
};

export const PERMISSIONS = [
  ["notes.write", "Record a symptom note"],
  ["notes.read", "Read every symptom note on the desk"],
  ["notes.manage", "Delete notes and open any record"],
  ["notes.export", "Download the symptom note CSV"],
  ["users.read", "View accounts"],
  ["users.write", "Create and update accounts"],
  ["users.delete", "Delete accounts"],
  ["roles.manage", "Create and edit roles and their permissions"],
  ["audit.read", "Read the audit log"],
  ["jobs.manage", "View the job queue and run URGENCY_CLASSIFY"],
  ["settings.manage", "Edit desk settings and the triageEnabled flag"],
  ["blog.manage", "Write and publish journal posts"],
  ["notifications.manage", "Send and remove notifications"],
  ["messages.read", "Read contact form messages"],
  ["media.manage", "Upload and remove files"],
  ["content.manage", "Edit testimonials and pricing plans"],
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number][0];

export const STAFF_DENIED = new Set<PermissionKey>(["users.delete", "roles.manage"]);

export const USER_PERMISSIONS: PermissionKey[] = ["notes.write"];

export const NOT_A_DIAGNOSIS =
  "Not a diagnosis. Urgency Desk only sorts the words you typed. It does not diagnose, and it does not give treatment, doses, or procedures.";
