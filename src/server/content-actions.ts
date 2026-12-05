"use server";

import { redirect } from "next/navigation";
import { audit } from "@/lib/audit";
import { requirePermission, requireUser } from "@/lib/auth";
import { dbError } from "@/lib/db-error";
import { checked, field, firstIssue } from "@/lib/form";
import type { ActionState } from "@/lib/notices";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/format";
import { removeUpload, saveUpload } from "@/lib/uploads";
import { contactSchema, postSchema } from "@/lib/validators";

export async function contactAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (field(formData, "company_website")) return { ok: "Message received. The desk will reply by email." };
  const parsed = contactSchema.safeParse({
    name: field(formData, "name"),
    email: field(formData, "email"),
    phone: field(formData, "phone"),
    company: field(formData, "company"),
    subject: field(formData, "subject"),
    body: field(formData, "body"),
  });
  if (!parsed.success) return { error: firstIssue(parsed.error) };
  const message = await prisma.contactMessage.create({ data: parsed.data });
  await audit({ action: "contact.create", entity: "ContactMessage", entityId: message.id, meta: { email: parsed.data.email } });
  return { ok: "Message received. The desk will reply by email." };
}

export async function deleteContactAction(formData: FormData) {
  const actor = await requirePermission("messages.read");
  const id = field(formData, "id");
  await prisma.contactMessage.delete({ where: { id } }).catch(() => null);
  await audit({ actorId: actor.id, action: "contact.delete", entity: "ContactMessage", entityId: id });
  redirect("/admin/contacts?notice=message-deleted");
}

export async function savePostAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const actor = await requirePermission("blog.manage");
  const parsed = postSchema.safeParse({
    title: field(formData, "title"),
    slug: field(formData, "slug"),
    excerpt: field(formData, "excerpt"),
    content: field(formData, "content"),
    authorName: field(formData, "authorName"),
  });
  if (!parsed.success) return { error: firstIssue(parsed.error) };
  const slug = slugify(parsed.data.slug || parsed.data.title);
  if (!slug) return { error: "Add a slug." };
  const published = checked(formData, "published");
  const id = field(formData, "id");
  let nextPath = "";
  try {
    if (id) {
      const existing = await prisma.blogPost.findUnique({ where: { id } });
      if (!existing) return { error: "That post is no longer there." };
      await prisma.blogPost.update({
        where: { id },
        data: {
          ...parsed.data,
          slug,
          published,
          publishedAt: published ? existing.publishedAt ?? new Date() : null,
        },
      });
      await audit({ actorId: actor.id, action: "blog.update", entity: "BlogPost", entityId: id });
      nextPath = `/admin/blog/${id}?notice=post-saved`;
    } else {
      const created = await prisma.blogPost.create({
        data: {
          ...parsed.data,
          slug,
          published,
          publishedAt: published ? new Date() : null,
        },
      });
      await audit({ actorId: actor.id, action: "blog.create", entity: "BlogPost", entityId: created.id });
      nextPath = `/admin/blog/${created.id}?notice=post-saved`;
    }
  } catch (error) {
    return { error: dbError(error, "Could not save that post.") };
  }
  redirect(nextPath);
}

export async function deletePostAction(formData: FormData) {
  const actor = await requirePermission("blog.manage");
  const id = field(formData, "id");
  await prisma.blogPost.delete({ where: { id } }).catch(() => null);
  await audit({ actorId: actor.id, action: "blog.delete", entity: "BlogPost", entityId: id });
  redirect("/admin/blog?notice=post-deleted");
}

export async function saveTestimonialAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const actor = await requirePermission("content.manage");
  const name = field(formData, "name").trim();
  const role = field(formData, "role").trim();
  const company = field(formData, "company").trim();
  const quote = field(formData, "quote").trim();
  if (name.length < 2 || quote.length < 12) return { error: "Add a name and a quote of at least 12 characters." };
  const sortOrder = Number(field(formData, "sortOrder") || "0");
  const published = checked(formData, "published");
  const id = field(formData, "id");
  const data = {
    name: name.slice(0, 80),
    role: role.slice(0, 80),
    company: company.slice(0, 80),
    quote: quote.slice(0, 500),
    published,
    sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0,
  };
  if (id) {
    await prisma.testimonial.update({ where: { id }, data });
    await audit({ actorId: actor.id, action: "testimonial.update", entity: "Testimonial", entityId: id });
  } else {
    const created = await prisma.testimonial.create({ data });
    await audit({ actorId: actor.id, action: "testimonial.create", entity: "Testimonial", entityId: created.id });
  }
  redirect("/admin/testimonials?notice=testimonial-saved");
}

export async function deleteTestimonialAction(formData: FormData) {
  const actor = await requirePermission("content.manage");
  const id = field(formData, "id");
  await prisma.testimonial.delete({ where: { id } }).catch(() => null);
  await audit({ actorId: actor.id, action: "testimonial.delete", entity: "Testimonial", entityId: id });
  redirect("/admin/testimonials?notice=testimonial-deleted");
}

export async function savePlanAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const actor = await requirePermission("content.manage");
  const name = field(formData, "name").trim().slice(0, 60);
  const description = field(formData, "description").trim().slice(0, 240);
  const interval = field(formData, "interval").trim().slice(0, 20) || "month";
  const dollars = Number(field(formData, "price"));
  if (name.length < 2 || description.length < 8 || !Number.isFinite(dollars) || dollars < 0) {
    return { error: "Add a name, a description, and a price of zero or more." };
  }
  const features = field(formData, "features")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 12);
  const data = {
    name,
    description,
    interval,
    priceCents: Math.round(dollars * 100),
    features: JSON.stringify(features),
    highlighted: checked(formData, "highlighted"),
    sortOrder: Number(field(formData, "sortOrder") || "0") || 0,
  };
  const id = field(formData, "id");
  try {
    if (id) {
      await prisma.pricingPlan.update({ where: { id }, data });
      await audit({ actorId: actor.id, action: "plan.update", entity: "PricingPlan", entityId: id });
    } else {
      const created = await prisma.pricingPlan.create({ data });
      await audit({ actorId: actor.id, action: "plan.create", entity: "PricingPlan", entityId: created.id });
    }
  } catch (error) {
    return { error: dbError(error, "Could not save that plan.") };
  }
  redirect("/admin/pricing?notice=plan-saved");
}

export async function deletePlanAction(formData: FormData) {
  const actor = await requirePermission("content.manage");
  const id = field(formData, "id");
  await prisma.pricingPlan.delete({ where: { id } }).catch(() => null);
  await audit({ actorId: actor.id, action: "plan.delete", entity: "PricingPlan", entityId: id });
  redirect("/admin/pricing?notice=plan-deleted");
}

const MIME_EXT: Record<string, string> = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "text/plain": ".txt",
  "application/pdf": ".pdf",
};

export async function uploadMediaAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const actor = await requirePermission("media.manage");
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "Choose a file." };
  if (file.size > 2_000_000) return { error: "Keep files under 2 MB." };
  const ext = MIME_EXT[file.type];
  if (!ext) return { error: "Use PNG, JPEG, WEBP, GIF, text, or PDF." };
  const alt = field(formData, "alt").trim().slice(0, 160);
  const filename = file.name.replace(/[^\w.\- ]+/g, "").slice(0, 80) || `file${ext}`;
  const storedName = `${crypto.randomUUID()}${ext}`;
  const bytes = Buffer.from(await file.arrayBuffer());
  await saveUpload(storedName, bytes);
  const asset = await prisma.mediaAsset.create({
    data: {
      filename,
      storedName,
      mimeType: file.type,
      url: "pending",
      size: bytes.length,
      alt,
      uploadedById: actor.id,
    },
  });
  await prisma.mediaAsset.update({ where: { id: asset.id }, data: { url: `/api/media/${asset.id}` } });
  await audit({ actorId: actor.id, action: "media.create", entity: "MediaAsset", entityId: asset.id });
  redirect("/admin/media?notice=media-saved");
}

export async function deleteMediaAction(formData: FormData) {
  const actor = await requirePermission("media.manage");
  const id = field(formData, "id");
  const asset = await prisma.mediaAsset.findUnique({ where: { id } });
  if (asset) {
    await removeUpload(asset.storedName);
    await prisma.mediaAsset.delete({ where: { id } });
    await audit({ actorId: actor.id, action: "media.delete", entity: "MediaAsset", entityId: id });
  }
  redirect("/admin/media?notice=media-deleted");
}

export async function sendNotificationAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const actor = await requirePermission("notifications.manage");
  const userId = field(formData, "userId");
  const title = field(formData, "title").trim().slice(0, 120);
  const body = field(formData, "body").trim().slice(0, 500);
  const href = field(formData, "href").trim().slice(0, 200);
  if (title.length < 3 || body.length < 8) return { error: "Add a title and a short message." };
  const recipient = await prisma.user.findUnique({ where: { id: userId } });
  if (!recipient) return { error: "Choose a person." };
  await prisma.notification.create({
    data: { userId, title, body, href: href.startsWith("/") ? href : null },
  });
  await audit({ actorId: actor.id, action: "notification.send", entity: "Notification", meta: { userId, title } });
  redirect("/admin/notifications?notice=notification-sent");
}

export async function deleteNotificationAction(formData: FormData) {
  const actor = await requirePermission("notifications.manage");
  const id = field(formData, "id");
  await prisma.notification.delete({ where: { id } }).catch(() => null);
  await audit({ actorId: actor.id, action: "notification.delete", entity: "Notification", entityId: id });
  redirect("/admin/notifications?notice=notification-deleted");
}

export async function readOwnNotification(userId: string) {
  return requireUser().then((user) => user.id === userId);
}
