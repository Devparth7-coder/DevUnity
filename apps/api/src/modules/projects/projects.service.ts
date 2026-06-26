import { ProjectModel } from "@devunity/database";
import { paginationQuerySchema, projectCreateSchema } from "@devunity/types";
import { NotFoundError } from "@devunity/utils";

export class ProjectsService {
  async list(query: unknown) {
    const parsed = paginationQuerySchema.parse(query);
    const filter = {
      status: "approved",
      visibility: "public",
      ...(parsed.search ? { $text: { $search: parsed.search } } : {}),
    };
    const skip = (parsed.page - 1) * parsed.limit;
    const [items, total] = await Promise.all([
      ProjectModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(parsed.limit).lean(),
      ProjectModel.countDocuments(filter),
    ]);

    return {
      items,
      pagination: {
        page: parsed.page,
        limit: parsed.limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / parsed.limit)),
        hasNextPage: parsed.page * parsed.limit < total,
        hasPreviousPage: parsed.page > 1,
      },
    };
  }

  async create(ownerId: string, input: unknown) {
    const payload = projectCreateSchema.parse(input);

    return ProjectModel.create({
      ...payload,
      ownerId,
      contributorIds: [ownerId],
      status: "pending",
    });
  }

  async approve(projectId: string, approvedById: string) {
    const project = await ProjectModel.findByIdAndUpdate(
      projectId,
      {
        status: "approved",
        approvedById,
        approvedAt: new Date(),
      },
      { new: true, runValidators: true },
    ).lean();

    if (!project) {
      throw new NotFoundError("Project");
    }

    return project;
  }
}
