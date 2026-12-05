"use server";

import { compare, hash } from "bcryptjs";
import { redirect } from "next/navigation";
import { audit } from "@/lib/audit";
import { requireUser, setSessionCookie } from "@/lib/auth";
import { field, firstIssue } from "@/lib/form";
import type { ActionState } from "@/lib/notices";
import { prisma } from "@/lib/prisma";
import { nameSchema, passwordSchema } from "@/lib/validators";

export async function updateProfileAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireUser();
  const nameResult = nameSchema.safeParse(field(formData, "name"));
  if (!nameResult.success) return { error: firstIssue(nameResult.error) };
  const title = field(formData, "title").trim().slice(0, 80);
  const phone = field(formData, "phone").trim().slice(0, 30);
  await prisma.user.update({
    where: { id: user.id },
    data: { name: nameResult.data, title, phone },
  });
  await audit({ actorId: user.id, action: "account.profile", entity: "User", entityId: user.id });
  return { ok: "Profile saved." };
}

export async function changePasswordAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireUser();
  const current = field(formData, "current");
  const nextResult = passwordSchema.safeParse(field(formData, "next"));
  if (!nextResult.success) return { error: firstIssue(nextResult.error) };
  if (field(formData, "confirm") !== nextResult.data) return { error: "Those passwords do not match." };
  const matches = await compare(current, user.passwordHash);
  if (!matches) return { error: "Current password is incorrect." };
  const sessionVersion = user.sessionVersion + 1;
  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash: await hash(nextResult.data, 10), sessionVersion },
  });
  await setSessionCookie({ sub: user.id, role: user.role.name, email: user.email, sv: sessionVersion });
  await audit({ actorId: user.id, action: "account.password", entity: "User", entityId: user.id });
  return { ok: "Password updated. Other sessions were signed out." };
}

export async function markNotificationReadAction(formData: FormData) {
  const user = await requireUser();
  const id = field(formData, "id");
  const back = field(formData, "back") || (user.role.name === "USER" ? "/desk/notifications" : "/admin/notifications");
  await prisma.notification.updateMany({
    where: { id, userId: user.id },
    data: { read: true },
  });
  redirect(`${back}?notice=notifications-read`);
}

export async function markAllNotificationsReadAction() {
  const user = await requireUser();
  await prisma.notification.updateMany({
    where: { userId: user.id, read: false },
    data: { read: true },
  });
  const back = user.role.name === "USER" ? "/desk/notifications" : "/admin/notifications";
  redirect(`${back}?notice=notifications-read`);
}
