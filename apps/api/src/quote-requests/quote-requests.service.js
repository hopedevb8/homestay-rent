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
exports.QuoteRequestsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let QuoteRequestsService = class QuoteRequestsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createQuoteRequest(dto, currentUser) {
        const user = await this.prisma.user.findUnique({
            where: { id: currentUser.userId },
            select: {
                id: true,
                email: true,
                fullName: true,
            },
        });
        if (!user) {
            throw new common_1.NotFoundException("User not found");
        }
        const checkIn = new Date(dto.checkIn);
        const checkOut = new Date(dto.checkOut);
        if (Number.isNaN(checkIn.getTime()) || Number.isNaN(checkOut.getTime())) {
            throw new common_1.BadRequestException("Invalid check-in or check-out date");
        }
        if (checkOut < checkIn) {
            throw new common_1.BadRequestException("Check-out cannot be before check-in");
        }
        const quoteRequest = await this.prisma.quoteRequest.create({
            data: {
                guestUserId: user.id,
                guestName: user.fullName?.trim() || user.email,
                guestEmail: user.email,
                guestPhone: dto.guestPhone.trim(),
                location: dto.location.trim(),
                checkIn,
                checkOut,
                guests: dto.guests,
                notes: dto.notes?.trim() || null,
            },
        });
        return this.serializeQuoteRequest(quoteRequest);
    }
    async listManagedQuoteRequests() {
        const requests = await this.prisma.quoteRequest.findMany({
            orderBy: { createdAt: "desc" },
        });
        return requests.map((request) => this.serializeQuoteRequest(request));
    }
    async updateQuoteRequestStatus(id, dto) {
        const request = await this.prisma.quoteRequest.findUnique({
            where: { id },
        });
        if (!request) {
            throw new common_1.NotFoundException("Quote request not found");
        }
        const updatedRequest = await this.prisma.quoteRequest.update({
            where: { id },
            data: {
                status: dto.status,
            },
        });
        return this.serializeQuoteRequest(updatedRequest);
    }
    serializeQuoteRequest(request) {
        return {
            id: request.id,
            guestUserId: request.guestUserId,
            guestName: request.guestName,
            guestEmail: request.guestEmail,
            guestPhone: request.guestPhone,
            location: request.location,
            checkIn: request.checkIn,
            checkOut: request.checkOut,
            guests: request.guests,
            status: request.status,
            notes: request.notes,
            createdAt: request.createdAt,
            updatedAt: request.updatedAt,
        };
    }
};
exports.QuoteRequestsService = QuoteRequestsService;
exports.QuoteRequestsService = QuoteRequestsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], QuoteRequestsService);
