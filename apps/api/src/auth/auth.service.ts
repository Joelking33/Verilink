import { ConflictException, Injectable, UnauthorizedException } from "@nestjs/common";
import { createHash, randomBytes } from "crypto";
import * as argon2 from "argon2";
import { z } from "zod";
import { PrismaService } from "../prisma/prisma.service";

const credentialsSchema = z.object({
  email: z.string().email().max(254).transform((value) => value.trim().toLowerCase()),
  password: z.string().min(12).max(128),
});

const registerSchema = credentialsSchema.extend({
  fullName: z.string().trim().min(2).max(120),
});

export type SessionCookie = {
  token: string;
  expiresAt: Date;
};

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async register(input: unknown): Promise<{ id: string; email: string; fullName: string }> {
    const data = registerSchema.parse(input);
    const existing = await this.prisma.user.findUnique({ where: { email: data.email } });
    if (existing) throw new ConflictException("Cette adresse e-mail est déjà utilisée.");

    const passwordHash = await argon2.hash(data.password, { type: argon2.argon2id });
    const user = await this.prisma.user.create({
      data: {
        fullName: data.fullName,
        email: data.email,
        passwordHash,
      },
    });
    return { id: user.id, email: user.email, fullName: user.fullName };
  }

  async login(input: unknown): Promise<SessionCookie & { user: { id: string; email: string; fullName: string; role: string } }> {
    const data = credentialsSchema.parse(input);
    const user = await this.prisma.user.findUnique({ where: { email: data.email } });
    if (!user || !user.isActive || !(await argon2.verify(user.passwordHash, data.password))) {
      throw new UnauthorizedException("Identifiants incorrects.");
    }

    const session = await this.createSession(user.id);
    return {
      ...session,
      user: { id: user.id, email: user.email, fullName: user.fullName, role: user.role },
    };
  }

  async logout(sessionToken: string | undefined): Promise<void> {
    if (!sessionToken) return;
    await this.prisma.session.updateMany({
      where: { tokenHash: this.hashToken(sessionToken), revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }

  async getUserBySession(sessionToken: string | undefined) {
    if (!sessionToken) return null;
    const session = await this.prisma.session.findFirst({
      where: {
        tokenHash: this.hashToken(sessionToken),
        revokedAt: null,
        expiresAt: { gt: new Date() },
      },
      include: { user: true },
    });
    if (!session || !session.user.isActive) return null;
    return session.user;
  }

  private async createSession(userId: string): Promise<SessionCookie> {
    const token = randomBytes(48).toString("base64url");
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    await this.prisma.session.create({
      data: {
        userId,
        tokenHash: this.hashToken(token),
        expiresAt,
      },
    });
    return { token, expiresAt };
  }

  private hashToken(token: string): string {
    return createHash("sha256").update(token).digest("hex");
  }
}
