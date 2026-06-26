import type { PermissionKey, RoleKey } from "@devunity/types";

declare global {
  namespace Express {
    interface Request {
      id: string;
      auth?: {
        userId: string;
        email: string;
        roles: RoleKey[];
        permissions: PermissionKey[];
        tokenVersion: number;
      };
    }
  }
}

export {};
