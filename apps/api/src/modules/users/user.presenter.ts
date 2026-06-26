import { permissionsForRoles } from "@devunity/auth";
import type { UserProfile } from "@devunity/types";
import type { UserDocument } from "@devunity/database";

type LeanUser = Partial<UserDocument> & {
  _id: { toString(): string };
  createdAt?: Date;
};

export function toUserProfile(user: LeanUser): UserProfile {
  const roles = user.roles ?? ["member"];

  return {
    id: user._id.toString(),
    name: user.name ?? "",
    username: user.username ?? "",
    email: user.email ?? "",
    avatarUrl: user.avatarUrl,
    bio: user.bio,
    department: user.department,
    graduationYear: user.graduationYear,
    githubUsername: user.githubUsername,
    linkedinUrl: user.linkedinUrl,
    portfolioUrl: user.portfolioUrl,
    roles,
    permissions: permissionsForRoles(roles),
    contributionScore: user.contributionScore ?? 0,
    badges: user.badges ?? [],
    createdAt: (user.createdAt ?? new Date()).toISOString(),
  };
}
