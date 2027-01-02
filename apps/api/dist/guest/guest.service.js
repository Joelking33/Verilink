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
exports.GuestUsageService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let GuestUsageService = class GuestUsageService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async status(sessionId) {
        if (!sessionId)
            return { consumed: false };
        const usage = await this.prisma.guestUsage.findUnique({ where: { sessionId } });
        return { consumed: usage?.consumed === true && usage.expiresAt > new Date() };
    }
    async consume(sessionId) {
        const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
        await this.prisma.$transaction(async (tx) => {
            const usage = await tx.guestUsage.findUnique({ where: { sessionId } });
            if (usage?.consumed) {
                throw new common_1.ConflictException("Vous avez utilisé votre vérification gratuite.");
            }
            await tx.guestUsage.upsert({
                where: { sessionId },
                create: { sessionId, consumed: true, expiresAt },
                update: { consumed: true, expiresAt },
            });
        });
    }
};
exports.GuestUsageService = GuestUsageService;
exports.GuestUsageService = GuestUsageService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GuestUsageService);
//# sourceMappingURL=guest.service.js.map