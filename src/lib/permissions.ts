import { STAFF_DENIED, type PermissionKey } from "@/lib/constants";

export function hasPermission(
  user: { role: { name: string; permissions: { permission: { key: string } }[] } },
  key: string,
) {
  return user.role.permissions.some((row) => row.permission.key === key);
}

export function canDeleteUsers(user: { role: { name: string; permissions: { permission: { key: string } }[] } }) {
  return user.role.name === "ADMIN" && hasPermission(user, "users.delete");
}

export function canEditRoles(user: { role: { name: string; permissions: { permission: { key: string } }[] } }) {
  return user.role.name === "ADMIN" && hasPermission(user, "roles.manage");
}

export function staffDenied(key: string) {
  return STAFF_DENIED.has(key as PermissionKey);
}
