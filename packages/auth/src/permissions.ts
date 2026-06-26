import { rolePermissionMatrix } from "@devunity/types";
import type { PermissionKey, RoleKey } from "@devunity/types";

export function permissionsForRoles(roles: RoleKey[]): PermissionKey[] {
  return Array.from(new Set(roles.flatMap((role) => rolePermissionMatrix[role] ?? [])));
}

export function hasPermission(roles: RoleKey[], permission: PermissionKey): boolean {
  return permissionsForRoles(roles).includes(permission);
}

export function hasAnyPermission(roles: RoleKey[], permissions: PermissionKey[]): boolean {
  return permissions.some((permission) => hasPermission(roles, permission));
}
