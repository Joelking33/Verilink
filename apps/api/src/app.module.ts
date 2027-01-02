import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { AppController } from "./app.controller";
import { PrismaModule } from "./prisma/prisma.module";
import { AuthModule } from "./auth/auth.module";
import { GuestModule } from "./guest/guest.module";
import { AdminModule } from "./admin/admin.module";
import { QueueModule } from "./queue/queue.module";
import { StorageModule } from "./storage/storage.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    GuestModule,
    AdminModule,
    QueueModule,
    StorageModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
