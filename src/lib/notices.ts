export type ActionState = {
  error?: string;
  ok?: string;
};

export const NOTICES: Record<string, string> = {
  "note-sorted": "The note was sorted. Read the band below. This is not a diagnosis.",
  "note-paused": "The note is waiting. triageEnabled is off, so URGENCY_CLASSIFY did not sort it.",
  "note-deleted": "Note deleted.",
  "user-saved": "Account saved.",
  "user-deleted": "Account deleted.",
  "role-saved": "Role saved.",
  "role-deleted": "Role deleted.",
  "jobs-ran": "The job runner finished.",
  "job-queued": "URGENCY_CLASSIFY queued.",
  "settings-saved": "Desk settings saved.",
  "post-saved": "Journal post saved.",
  "post-deleted": "Journal post deleted.",
  "message-deleted": "Message deleted.",
  "testimonial-saved": "Testimonial saved.",
  "testimonial-deleted": "Testimonial deleted.",
  "plan-saved": "Plan saved.",
  "plan-deleted": "Plan deleted.",
  "media-saved": "File saved.",
  "media-deleted": "File deleted.",
  "notification-sent": "Notification sent.",
  "notification-deleted": "Notification deleted.",
  "notifications-read": "Notifications marked read.",
};

export const ERRORS: Record<string, string> = {
  missing: "That record is no longer there.",
  forbidden: "You do not have permission to do that.",
  "last-admin": "Keep at least one active administrator.",
  "own-account": "You cannot delete the account you are signed in with.",
  "system-role": "Built-in roles stay on the books. You can still edit their permissions.",
  "role-in-use": "Reassign people on this role before deleting it.",
  "has-notes": "This account still has symptom notes. Those notes stay with the author.",
  "staff-locked": "Staff cannot edit roles or delete users.",
  "not-author": "You can only delete a note you recorded.",
};
