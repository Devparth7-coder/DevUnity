import { Router } from "express";
import { objectIdSchema, paginationQuerySchema, updateProfileSchema } from "@devunity/types";
import { z } from "zod";
import { sendOk } from "../../http/response";
import { authenticate } from "../../middleware/auth";
import { requirePermission } from "../../middleware/require-permission";
import { validate } from "../../middleware/validate";
import { UsersService } from "./users.service";

export const usersRouter = Router();
const usersService = new UsersService();
const idParamsSchema = z.object({ id: objectIdSchema });

usersRouter.get("/me", authenticate, async (request, response, next) => {
  try {
    sendOk(response, await usersService.me(request.auth!.userId));
  } catch (error) {
    next(error);
  }
});

usersRouter.patch(
  "/me",
  authenticate,
  validate({ body: updateProfileSchema }),
  async (request, response, next) => {
    try {
      sendOk(response, await usersService.updateMe(request.auth!.userId, request.body));
    } catch (error) {
      next(error);
    }
  },
);

usersRouter.get(
  "/",
  authenticate,
  requirePermission("users:manage"),
  validate({ query: paginationQuerySchema }),
  async (request, response, next) => {
    try {
      sendOk(response, await usersService.list(request.query));
    } catch (error) {
      next(error);
    }
  },
);

usersRouter.patch(
  "/:id/roles",
  authenticate,
  requirePermission("roles:manage"),
  validate({ params: idParamsSchema }),
  async (request, response, next) => {
    try {
      sendOk(response, await usersService.assignRoles(request.params.id, request.body));
    } catch (error) {
      next(error);
    }
  },
);
