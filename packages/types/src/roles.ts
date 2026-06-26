export const roleKeys = [
  "admin",
  "president",
  "vice_president",
  "tech_head",
  "mentor",
  "member",
  "visitor",
] as const;

export type RoleKey = (typeof roleKeys)[number];

export const permissionKeys = [
  "analytics:read",
  "announcements:write",
  "audit:read",
  "blogs:moderate",
  "certificates:generate",
  "events:manage",
  "leaderboard:manage",
  "projects:approve",
  "projects:write",
  "roles:manage",
  "settings:manage",
  "users:manage",
] as const;

export type PermissionKey = (typeof permissionKeys)[number];

export const rolePermissionMatrix: Record<RoleKey, PermissionKey[]> = {
  admin: [...permissionKeys],
  president: [
    "analytics:read",
    "announcements:write",
    "audit:read",
    "blogs:moderate",
    "certificates:generate",
    "events:manage",
    "leaderboard:manage",
    "projects:approve",
    "projects:write",
    "roles:manage",
    "settings:manage",
    "users:manage",
  ],
  vice_president: [
    "analytics:read",
    "announcements:write",
    "blogs:moderate",
    "certificates:generate",
    "events:manage",
    "leaderboard:manage",
    "projects:approve",
    "projects:write",
    "users:manage",
  ],
  tech_head: [
    "analytics:read",
    "blogs:moderate",
    "events:manage",
    "leaderboard:manage",
    "projects:approve",
    "projects:write",
  ],
  mentor: ["analytics:read", "projects:write"],
  member: ["projects:write"],
  visitor: [],
};
