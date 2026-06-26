import { Router } from "express";
import { aiRouter } from "./modules/ai/ai.routes";
import { authRouter } from "./modules/auth/auth.routes";
import { chatRouter } from "./modules/chat/chat.routes";
import { eventsRouter } from "./modules/events/events.routes";
import { leaderboardRouter } from "./modules/leaderboard/leaderboard.routes";
import { platformRouter } from "./modules/platform/platform.routes";
import { projectsRouter } from "./modules/projects/projects.routes";
import { usersRouter } from "./modules/users/users.routes";

export const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/users", usersRouter);
apiRouter.use("/projects", projectsRouter);
apiRouter.use("/events", eventsRouter);
apiRouter.use("/leaderboard", leaderboardRouter);
apiRouter.use("/platform", platformRouter);
apiRouter.use("/chats", chatRouter);
apiRouter.use("/ai", aiRouter);
