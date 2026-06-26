import type { FilterQuery, Model, ProjectionType, QueryOptions, UpdateQuery } from "mongoose";
import { createPaginationMeta, createPaginationWindow } from "@devunity/utils";
import type { PaginatedResponse } from "@devunity/types";

export class BaseRepository<TDocument> {
  protected readonly model: Model<TDocument>;

  constructor(model: Model<TDocument>) {
    this.model = model;
  }

  findById(id: string, projection?: ProjectionType<TDocument>) {
    return this.model.findById(id, projection).lean();
  }

  findOne(filter: FilterQuery<TDocument>, projection?: ProjectionType<TDocument>) {
    return this.model.findOne(filter, projection).lean();
  }

  create(payload: Partial<TDocument>) {
    return this.model.create(payload);
  }

  updateById(id: string, update: UpdateQuery<TDocument>, options?: QueryOptions<TDocument>) {
    return this.model.findByIdAndUpdate(id, update, { new: true, runValidators: true, ...options }).lean();
  }

  async paginate(
    filter: FilterQuery<TDocument>,
    input: { page?: number; limit?: number },
    options?: QueryOptions<TDocument>,
  ): Promise<PaginatedResponse<unknown>> {
    const window = createPaginationWindow(input);
    const [items, total] = await Promise.all([
      this.model.find(filter, null, options).skip(window.skip).limit(window.limit).lean(),
      this.model.countDocuments(filter),
    ]);

    return {
      items,
      pagination: createPaginationMeta(window.page, window.limit, total),
    };
  }
}
