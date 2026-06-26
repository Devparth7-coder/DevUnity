import { Router } from "express";
import { sendOk } from "../../http/response";
import { PlatformService } from "./platform.service";

export const platformRouter = Router();
const platformService = new PlatformService();

platformRouter.get("/overview", async (_request, response, next) => {
  try {
    sendOk(response, await platformService.overview());
  } catch (error) {
    next(error);
  }
});
