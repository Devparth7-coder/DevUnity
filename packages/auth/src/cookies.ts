export const authCookieNames = {
  access: "devunity_access",
  refresh: "devunity_refresh",
} as const;

export interface CookieSecurityOptions {
  production: boolean;
  domain?: string;
}

export function createAuthCookieOptions(options: CookieSecurityOptions) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: options.production,
    domain: options.domain === "localhost" ? undefined : options.domain,
    path: "/",
  };
}
