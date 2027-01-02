import { PrismaService } from "../prisma/prisma.service";
export declare class GuestUsageService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    status(sessionId: string | undefined): Promise<{
        consumed: boolean;
    }>;
    consume(sessionId: string): Promise<void>;
}
