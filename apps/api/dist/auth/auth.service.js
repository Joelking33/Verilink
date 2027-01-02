"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
const argon2 = require("argon2");
const zod_1 = require("zod");
const prisma_service_1 = require("../prisma/prisma.service");
const credentialsSchema = zod_1.z.object({
    email: zod_1.z.string().email().max(254).transform((value) => value.trim().toLowerCase()),
    password: zod_1.z.string().min(12).max(128),
});
const registerSchema = credentialsSchema.extend({
    fullName: zod_1.z.string().trim().min(2).max(120),
});
let AuthService = class AuthService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async register(input) {
        const data = registerSchema.parse(input);
        const existing = await this.prisma.user.findUnique({ where: { email: data.email } });
        if (existing)
            throw new common_1.ConflictException("Cette adresse e-mail est déjà utilisée.");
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
    async login(input) {
        const data = credentialsSchema.parse(input);
        const user = await this.prisma.user.findUnique({ where: { email: data.email } });
        if (!user || !user.isActive || !(await argon2.verify(user.passwordHash, data.password))) {
            throw new common_1.UnauthorizedException("Identifiants incorrects.");
        }
        const session = await this.createSession(user.id);
        return {
            ...session,
            user: { id: user.id, email: user.email, fullName: user.fullName, role: user.role },
        };
    }
    async logout(sessionToken) {
        if (!sessionToken)
            return;
        await this.prisma.session.updateMany({
            where: { tokenHash: this.hashToken(sessionToken), revokedAt: null },
            data: { revokedAt: new Date() },
        });
    }
    async getUserBySession(sessionToken) {
        if (!sessionToken)
            return null;
        const session = await this.prisma.session.findFirst({
            where: {
                tokenHash: this.hashToken(sessionToken),
                revokedAt: null,
                expiresAt: { gt: new Date() },
            },
            include: { user: true },
        });
        if (!session || !session.user.isActive)
            return null;
        return session.user;
    }
    async createSession(userId) {
        const token = (0, crypto_1.randomBytes)(48).toString("base64url");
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
    hashToken(token) {
        return (0, crypto_1.createHash)("sha256").update(token).digest("hex");
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AuthService);
//# sourceMappingURL=auth.service.js.map