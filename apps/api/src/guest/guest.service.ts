import { ConflictException, Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class GuestUsageService {
  constructor(private readonly prisma: PrismaService) {}

  async status(sessionId: string | undefined): Promise<{ consumed: boolean }> {
    if (!sessionId) return { consumed: false };
    const usage = await this.prisma.guestUsage.findUnique({ where: { sessionId } });
    return { consumed: usage?.consumed === true && usage.expiresAt > new Date() };
  }

  async consume(sessionId: string): Promise<void> {
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    await this.prisma.$transaction(async (tx) => {
      const usage = await tx.guestUsage.findUnique({ where: { sessionId } });
      if (usage?.consumed) {
        throw new ConflictException("Vous avez utilisé votre vérification gratuite.");
      }

      await tx.guestUsage.upsert({
        where: { sessionId },
        create: { sessionId, consumed: true, expiresAt },
        update: { consumed: true, expiresAt },
      });
    });
  }
}
