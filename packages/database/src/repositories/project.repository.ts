import { ProjectModel } from "../models/project.model";
import type { ProjectDocument } from "../models/project.model";
import { BaseRepository } from "./base.repository";

export class ProjectRepository extends BaseRepository<ProjectDocument> {
  constructor() {
    super(ProjectModel);
  }

  findApproved(page: number, limit: number, search?: string) {
    const filter = {
      status: "approved",
      visibility: "public",
      ...(search ? { $text: { $search: search } } : {}),
    };

    return this.paginate(filter, { page, limit }, { sort: { createdAt: -1 } });
  }
}
