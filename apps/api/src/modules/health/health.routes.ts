import { Router } from "express";
import mongoose from "mongoose";
import { sendOk } from "../../http/response";

export const healthRouter = Router();

healthRouter.get("/health", (_request, response) => {
  sendOk(response, {
    status: "ok",
    mongo: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    uptime: process.uptime(),
  });
});
