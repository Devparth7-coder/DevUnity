import { Router } from "express";
import { authCookieNames } from "@devunity/auth";
import { loginSchema, registerUserSchema } from "@devunity/types";
import { sendOk } from "../../http/response";
import { validate } from "../../middleware/validate";
import { AuthService } from "./auth.service";

export const authRouter = Router();
const authService = new AuthService();

authRouter.post("/register", validate({ body: registerUserSchema }), async (request, response, next) => {
  try {
    const session = await authService.register(request.body);
    response.cookie(authCookieNames.access, session.tokens.accessToken, session.cookieOptions);
    response.cookie(authCookieNames.refresh, session.tokens.refreshToken, session.cookieOptions);
    sendOk(response, { user: session.user, accessToken: session.tokens.accessToken }, 201);
  } catch (error) {
    next(error);
  }
});

authRouter.post("/login", validate({ body: loginSchema }), async (request, response, next) => {
  try {
    const session = await authService.login(request.body);
    response.cookie(authCookieNames.access, session.tokens.accessToken, session.cookieOptions);
    response.cookie(authCookieNames.refresh, session.tokens.refreshToken, session.cookieOptions);
    sendOk(response, { user: session.user, accessToken: session.tokens.accessToken });
  } catch (error) {
    next(error);
  }
});

authRouter.post("/logout", (_request, response) => {
  response.clearCookie(authCookieNames.access);
  response.clearCookie(authCookieNames.refresh);
  sendOk(response, { success: true });
});
