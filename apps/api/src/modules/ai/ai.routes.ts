import { Router } from "express";
import { z } from "zod";
import { authenticate } from "../../middleware/auth";
import { sendOk } from "../../http/response";
import { validate } from "../../middleware/validate";
import { AiService } from "./ai.service";
import type { AiTool } from "./ai.service";

const aiRequestSchema = z.object({
  prompt: z.string().trim().min(8).max(12000),
  context: z.string().trim().max(12000).optional(),
});

export const aiRouter = Router();
const aiService = new AiService();

const toolRoutes: Array<{ path: string; tool: AiTool }> = [
  { path: "/assistant", tool: "assistant" },
  { path: "/resume", tool: "resume" },
  { path: "/project-ideas", tool: "project-ideas" },
  { path: "/roadmap", tool: "roadmap" },
  { path: "/interview", tool: "interview" },
  { path: "/code-review", tool: "code-review" },
  { path: "/documentation", tool: "documentation" },
];

for (const route of toolRoutes) {
  aiRouter.post(
    route.path,
    authenticate,
    validate({ body: aiRequestSchema }),
    async (request, response, next) => {
      try {
        sendOk(response, await aiService.run(route.tool, request.auth!.userId, request.body));
      } catch (error) {
        next(error);
      }
    },
  );
}
