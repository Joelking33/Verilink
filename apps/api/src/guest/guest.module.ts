import { Module } from "@nestjs/common";
import { GuestController } from "./guest.controller";
import { GuestUsageService } from "./guest.service";

@Module({
  controllers: [GuestController],
  providers: [GuestUsageService],
})
export class GuestModule {}
