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
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const argon2 = require("argon2");
const prisma_service_1 = require("../prisma/prisma.service");
const users_service_1 = require("../users/users.service");
let AuthService = class AuthService {
    constructor(usersService, prisma, jwtService, configService) {
        this.usersService = usersService;
        this.prisma = prisma;
        this.jwtService = jwtService;
        this.configService = configService;
    }
    async register(dto, meta) {
        const existingUser = await this.usersService.findByEmail(dto.email);
        if (existingUser) {
            throw new common_1.ConflictException("Email is already registered");
        }
        const passwordHash = await argon2.hash(dto.password);
        const user = await this.usersService.createUser({
            email: dto.email,
            fullName: dto.fullName,
            passwordHash,
        });
        return this.createAuthResponse(user, meta);
    }
    async login(dto, meta) {
        const user = await this.usersService.findByEmail(dto.email);
        if (!user) {
            throw new common_1.UnauthorizedException("Invalid credentials");
        }
        const passwordMatches = await argon2.verify(user.passwordHash, dto.password);
        if (!passwordMatches) {
            throw new common_1.UnauthorizedException("Invalid credentials");
        }
        return this.createAuthResponse(this.toSafeUser(user), meta);
    }
    async refresh(dto, meta) {
        const payload = await this.verifyRefreshToken(dto.refreshToken);
        const session = await this.prisma.authSession.findUnique({
            where: { id: payload.sid },
            include: { user: true },
        });
        if (!session ||
            session.userId !== payload.sub ||
            session.revokedAt ||
            session.expiresAt <= new Date()) {
            throw new common_1.UnauthorizedException("Refresh session is invalid");
        }
        const tokenMatches = await argon2.verify(session.hashedToken, dto.refreshToken);
        if (!tokenMatches) {
            throw new common_1.UnauthorizedException("Refresh token is invalid");
        }
        await this.prisma.authSession.update({
            where: { id: session.id },
            data: { revokedAt: new Date() },
        });
        return this.createAuthResponse(this.toSafeUser(session.user), meta);
    }
    async logout(userId) {
        await this.prisma.authSession.updateMany({
            where: {
                userId,
                revokedAt: null,
            },
            data: {
                revokedAt: new Date(),
            },
        });
        return {
            success: true,
        };
    }
    getProfile(userId) {
        return this.usersService.findById(userId);
    }
    async createAuthResponse(user, meta) {
        const refreshTtl = this.configService.getOrThrow("JWT_REFRESH_TTL");
        const accessTtl = this.configService.getOrThrow("JWT_ACCESS_TTL");
        const refreshExpiry = this.resolveRefreshExpiry(refreshTtl);
        const session = await this.prisma.authSession.create({
            data: {
                userId: user.id,
                ipAddress: meta.ipAddress,
                userAgent: meta.userAgent,
                expiresAt: refreshExpiry,
                hashedToken: "pending",
            },
        });
        const accessToken = await this.jwtService.signAsync({
            sub: user.id,
            email: user.email,
            role: user.role,
        }, {
            secret: this.configService.getOrThrow("JWT_ACCESS_SECRET"),
            expiresIn: accessTtl,
        });
        const refreshToken = await this.jwtService.signAsync({
            sub: user.id,
            sid: session.id,
            type: "refresh",
        }, {
            secret: this.configService.getOrThrow("JWT_REFRESH_SECRET"),
            expiresIn: refreshTtl,
        });
        await this.prisma.authSession.update({
            where: { id: session.id },
            data: {
                hashedToken: await argon2.hash(refreshToken),
            },
        });
        return {
            accessToken,
            refreshToken,
            user,
        };
    }
    async verifyRefreshToken(refreshToken) {
        try {
            return await this.jwtService.verifyAsync(refreshToken, {
                secret: this.configService.getOrThrow("JWT_REFRESH_SECRET"),
            });
        }
        catch {
            throw new common_1.UnauthorizedException("Refresh token is invalid or expired");
        }
    }
    resolveRefreshExpiry(ttl) {
        const now = Date.now();
        const daysMatch = ttl.match(/^(\d+)d$/);
        const hoursMatch = ttl.match(/^(\d+)h$/);
        const minutesMatch = ttl.match(/^(\d+)m$/);
        if (daysMatch) {
            return new Date(now + Number(daysMatch[1]) * 24 * 60 * 60 * 1000);
        }
        if (hoursMatch) {
            return new Date(now + Number(hoursMatch[1]) * 60 * 60 * 1000);
        }
        if (minutesMatch) {
            return new Date(now + Number(minutesMatch[1]) * 60 * 1000);
        }
        return new Date(now + 30 * 24 * 60 * 60 * 1000);
    }
    toSafeUser(user) {
        return {
            id: user.id,
            email: user.email,
            fullName: user.fullName,
            role: user.role,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        prisma_service_1.PrismaService,
        jwt_1.JwtService,
        config_1.ConfigService])
], AuthService);
