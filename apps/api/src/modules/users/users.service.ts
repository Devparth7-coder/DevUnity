import { assignRolesSchema, paginationQuerySchema, updateProfileSchema } from "@devunity/types";
import { UserRepository } from "@devunity/database";
import { NotFoundError } from "@devunity/utils";
import { toUserProfile } from "./user.presenter";

export class UsersService {
  private readonly users = new UserRepository();

  async me(userId: string) {
    const user = await this.users.findPublicById(userId);

    if (!user) {
      throw new NotFoundError("User");
    }

    return toUserProfile(user);
  }

  async updateMe(userId: string, input: unknown) {
    const payload = updateProfileSchema.parse(input);
    const user = await this.users.updateById(userId, payload);

    if (!user) {
      throw new NotFoundError("User");
    }

    return toUserProfile(user);
  }

  async list(query: unknown) {
    const parsed = paginationQuerySchema.parse(query);
    const filter = parsed.search ? { $text: { $search: parsed.search } } : {};
    return this.users.searchMembers(filter, parsed.page, parsed.limit);
  }

  async assignRoles(userId: string, input: unknown) {
    const payload = assignRolesSchema.parse(input);
    const user = await this.users.updateById(userId, { roles: payload.roles });

    if (!user) {
      throw new NotFoundError("User");
    }

    return toUserProfile(user);
  }
}
