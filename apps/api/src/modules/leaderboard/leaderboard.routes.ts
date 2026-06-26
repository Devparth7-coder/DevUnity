import { Router } from "express";
import { leaderboardQuerySchema } from "@devunity/types";
import { sendOk } from "../../http/response";
import { validate } from "../../middleware/validate";
import { LeaderboardService } from "./leaderboard.service";

export const leaderboardRouter = Router();
const leaderboardService = new LeaderboardService();

leaderboardRouter.get("/", validate({ query: leaderboardQuerySchema }), async (request, response, next) => {
  try {
    sendOk(response, await leaderboardService.get(request.query));
  } catch (error) {
    next(error);
  }
});
