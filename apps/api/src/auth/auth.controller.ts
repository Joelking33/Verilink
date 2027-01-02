import { Body, Controller, Get, Post, Req, Res } from "@nestjs/common";
import type { Request, Response } from "express";
import { AuthService } from "./auth.service";

@Controller("auth")
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post("register")
  register(@Body() body: unknown) {
    return this.auth.register(body);
  }

  @Post("login")
  async login(
    @Body() body: unknown,
    @Res({ passthrough: true }) response: Response,
  ) {
    const result = await this.auth.login(body);
    response.cookie("verilink_session", result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      expires: result.expiresAt,
      path: "/",
    });
    const { token: _token, expiresAt: _expiresAt, ...safe } = result;
    return safe;
  }

  @Post("logout")
  async logout(@Req() request: Request, @Res({ passthrough: true }) response: Response) {
    await this.auth.logout(request.cookies?.verilink_session);
    response.clearCookie("verilink_session", { path: "/" });
    return { success: true };
  }

  @Get("me")
  async me(@Req() request: Request) {
    const user = await this.auth.getUserBySession(request.cookies?.verilink_session);
    return user ? {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
    } : null;
  }
}
