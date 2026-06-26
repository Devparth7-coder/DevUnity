import { Router } from "express";
import { objectIdSchema, paginationQuerySchema, projectCreateSchema } from "@devunity/types";
import { z } from "zod";
import { sendOk } from "../../http/response";
import { authenticate } from "../../middleware/auth";
import { requirePermission } from "../../middleware/require-permission";
import { validate } from "../../middleware/validate";
import { ProjectsService } from "./projects.service";

export const projectsRouter = Router();
const projectsService = new ProjectsService();
const idParamsSchema = z.object({ id: objectIdSchema });

projectsRouter.get("/", validate({ query: paginationQuerySchema }), async (request, response, next) => {
  try {
    sendOk(response, await projectsService.list(request.query));
  } catch (error) {
    next(error);
  }
});

projectsRouter.post(
  "/",
  authenticate,
  requirePermission("projects:write"),
  validate({ body: projectCreateSchema }),
  async (request, response, next) => {
    try {
      sendOk(response, await projectsService.create(request.auth!.userId, request.body), 201);
    } catch (error) {
      next(error);
    }
  },
);

projectsRouter.post(
  "/:id/approve",
  authenticate,
  requirePermission("projects:approve"),
  validate({ params: idParamsSchema }),
  async (request, response, next) => {
    try {
      sendOk(response, await projectsService.approve(request.params.id, request.auth!.userId));
    } catch (error) {
      next(error);
    }
  },
);
