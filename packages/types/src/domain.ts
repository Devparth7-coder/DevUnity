import type { PermissionKey, RoleKey } from "./roles";

export type EntityId = string;

export type ISODateString = string;

export type Visibility = "public" | "members" | "private";

export type PublicationStatus = "draft" | "review" | "published" | "archived";

export type ApprovalStatus = "draft" | "pending" | "approved" | "rejected";

export type EventMode = "online" | "offline" | "hybrid";

export type LeaderboardPeriod = "weekly" | "monthly" | "semester" | "overall";

export interface AuditActor {
  id: EntityId;
  name: string;
  roles: RoleKey[];
}

export interface UserProfile {
  id: EntityId;
  name: string;
  username: string;
  email: string;
  avatarUrl?: string | undefined;
  bio?: string | undefined;
  department?: string | undefined;
  graduationYear?: number | undefined;
  githubUsername?: string | undefined;
  linkedinUrl?: string | undefined;
  portfolioUrl?: string | undefined;
  roles: RoleKey[];
  permissions: PermissionKey[];
  contributionScore: number;
  rank?: number | undefined;
  badges: string[];
  createdAt: ISODateString;
}

export interface ProjectSummary {
  id: EntityId;
  slug: string;
  title: string;
  excerpt: string;
  bannerUrl?: string | undefined;
  status: ApprovalStatus;
  techStack: string[];
  contributors: Array<{
    id: EntityId;
    name: string;
    avatarUrl?: string | undefined;
  }>;
  likes: number;
  bookmarks: number;
  createdAt: ISODateString;
}

export interface EventSummary {
  id: EntityId;
  slug: string;
  title: string;
  mode: EventMode;
  startsAt: ISODateString;
  endsAt: ISODateString;
  venue?: string | undefined;
  capacity?: number | undefined;
  registeredCount: number;
  organizerNames: string[];
}

export interface LeaderboardEntry {
  userId: EntityId;
  name: string;
  username: string;
  avatarUrl?: string | undefined;
  score: number;
  rank: number;
  previousRank?: number | undefined;
  rankDelta: number;
  badges: string[];
  sourceBreakdown: {
    projects: number;
    events: number;
    github: number;
    mentoring: number;
    blogs: number;
    attendance: number;
    innovation: number;
  };
}

export interface PlatformOverview {
  stats: {
    members: number;
    activeProjects: number;
    eventsHosted: number;
    certificatesIssued: number;
  };
  leadership: Array<{
    role: string;
    name: string;
  }>;
  featuredProjects: ProjectSummary[];
  upcomingEvents: EventSummary[];
  leaderboard: LeaderboardEntry[];
}
