import { z } from "zod";
import { roleKeys } from "./roles";

export const objectIdSchema = z.string().regex(/^[a-f\d]{24}$/i, "Expected a MongoDB ObjectId");

export const slugSchema = z
  .string()
  .min(3)
  .max(96)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase words separated by hyphens");

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().max(120).optional(),
});

export const registerUserSchema = z.object({
  name: z.string().trim().min(2).max(96),
  username: z
    .string()
    .trim()
    .min(3)
    .max(32)
    .regex(/^[a-zA-Z0-9_]+$/, "Use letters, numbers, and underscores only"),
  email: z.string().trim().email().max(160).toLowerCase(),
  password: z.string().min(10).max(128),
  department: z.string().trim().max(120).optional(),
  graduationYear: z.coerce.number().int().min(2020).max(2100).optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(1),
});

export const updateProfileSchema = z.object({
  name: z.string().trim().min(2).max(96).optional(),
  bio: z.string().trim().max(600).optional(),
  department: z.string().trim().max(120).optional(),
  graduationYear: z.coerce.number().int().min(2020).max(2100).optional(),
  githubUsername: z.string().trim().max(60).optional(),
  linkedinUrl: z.string().url().max(240).optional(),
  portfolioUrl: z.string().url().max(240).optional(),
});

export const assignRolesSchema = z.object({
  roles: z.array(z.enum(roleKeys)).min(1),
});

export const projectCreateSchema = z.object({
  title: z.string().trim().min(3).max(120),
  slug: slugSchema,
  excerpt: z.string().trim().min(24).max(280),
  problemStatement: z.string().trim().min(24).max(2000),
  architecture: z.string().trim().min(24).max(4000),
  techStack: z.array(z.string().trim().min(1).max(40)).min(1).max(16),
  githubUrl: z.string().url().optional(),
  deploymentUrl: z.string().url().optional(),
  documentationUrl: z.string().url().optional(),
  roadmap: z
    .array(
      z.object({
        title: z.string().trim().min(2).max(120),
        status: z.enum(["planned", "in_progress", "done"]),
      }),
    )
    .default([]),
});

export const eventCreateSchema = z.object({
  title: z.string().trim().min(3).max(140),
  slug: slugSchema,
  description: z.string().trim().min(24).max(4000),
  mode: z.enum(["online", "offline", "hybrid"]),
  venue: z.string().trim().max(180).optional(),
  startsAt: z.coerce.date(),
  endsAt: z.coerce.date(),
  capacity: z.coerce.number().int().min(1).max(10000).optional(),
});

export const leaderboardQuerySchema = z.object({
  period: z.enum(["weekly", "monthly", "semester", "overall"]).default("overall"),
});

export type RegisterUserInput = z.infer<typeof registerUserSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type AssignRolesInput = z.infer<typeof assignRolesSchema>;
export type ProjectCreateInput = z.infer<typeof projectCreateSchema>;
export type EventCreateInput = z.infer<typeof eventCreateSchema>;
