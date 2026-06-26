import { Router } from "express";
import { eventCreateSchema, objectIdSchema, paginationQuerySchema } from "@devunity/types";
import { z } from "zod";
import { sendOk } from "../../http/response";
import { authenticate } from "../../middleware/auth";
import { requirePermission } from "../../middleware/require-permission";
import { validate } from "../../middleware/validate";
import { EventsService } from "./events.service";

export const eventsRouter = Router();
const eventsService = new EventsService();
const idParamsSchema = z.object({ id: objectIdSchema });

eventsRouter.get("/", validate({ query: paginationQuerySchema }), async (request, response, next) => {
  try {
    sendOk(response, await eventsService.list(request.query));
  } catch (error) {
    next(error);
  }
});

eventsRouter.post(
  "/",
  authenticate,
  requirePermission("events:manage"),
  validate({ body: eventCreateSchema }),
  async (request, response, next) => {
    try {
      sendOk(response, await eventsService.create(request.auth!.userId, request.body), 201);
    } catch (error) {
      next(error);
    }
  },
);

eventsRouter.post(
  "/:id/register",
  authenticate,
  validate({ params: idParamsSchema }),
  async (request, response, next) => {
    try {
      sendOk(response, await eventsService.register(request.params.id, request.auth!.userId));
    } catch (error) {
      next(error);
    }
  },
);
