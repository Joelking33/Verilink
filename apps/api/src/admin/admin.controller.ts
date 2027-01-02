import { Controller, Get, UseGuards } from "@nestjs/common";
import { AuthGuard } from "../auth/auth.guard";
import { Roles } from "../auth/roles.decorator";
import { RolesGuard } from "../auth/roles.guard";

@Controller("admin")
@UseGuards(AuthGuard, RolesGuard)
export class AdminController {
  @Get("health")
  @Roles("ADMIN", "SUPER_ADMIN")
  health() {
    return { status: "authorized", scope: "admin" };
  }
}
