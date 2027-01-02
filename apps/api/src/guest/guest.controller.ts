import { Controller, Get, Post, Req, Res } from "@nestjs/common";
import { randomUUID } from "crypto";
import type { Request, Response } from "express";
import { GuestUsageService } from "./guest.service";

@Controller("guest")
export class GuestController {
  constructor(private readonly usage: GuestUsageService) {}

  @Get("status")
  status(@Req() request: Request) {
    return this.usage.status(request.cookies?.verilink_guest);
  }

  @Post("consume")
  async consume(@Req() request: Request, @Res({ passthrough: true }) response: Response) {
    const sessionId = request.cookies?.verilink_guest || randomUUID();
    await this.usage.consume(sessionId);
    response.cookie("verilink_guest", sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
      path: "/",
    });
    return { consumed: true };
  }
}
