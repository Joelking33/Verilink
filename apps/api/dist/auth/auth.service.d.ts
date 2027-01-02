import { PrismaService } from "../prisma/prisma.service";
export type SessionCookie = {
    token: string;
    expiresAt: Date;
};
export declare class AuthService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    register(input: unknown): Promise<{
        id: string;
        email: string;
        fullName: string;
    }>;
    login(input: unknown): Promise<SessionCookie & {
        user: {
            id: string;
            email: string;
            fullName: string;
            role: string;
        };
    }>;
    logout(sessionToken: string | undefined): Promise<void>;
    getUserBySession(sessionToken: string | undefined): Promise<{
        id: string;
        createdAt: Date;
        fullName: string;
        email: string;
        passwordHash: string;
        role: import("@verilink/database").$Enums.Role;
        isEmailVerified: boolean;
        isActive: boolean;
        updatedAt: Date;
        deletedAt: Date | null;
    } | null>;
    private createSession;
    private hashToken;
}
