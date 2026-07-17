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
exports.RoomsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const roomRelationsInclude = {
    images: {
        orderBy: { sortOrder: "asc" },
    },
    roomAmenities: {
        orderBy: { sortOrder: "asc" },
        include: {
            amenity: true,
        },
    },
};
let RoomsService = class RoomsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async listPublishedRooms() {
        const rooms = await this.prisma.room.findMany({
            where: { status: client_1.RoomStatus.PUBLISHED },
            include: roomRelationsInclude,
            orderBy: { createdAt: "desc" },
        });
        return rooms.map((room) => this.serializeRoom(room));
    }
    async listManagedRooms() {
        const rooms = await this.prisma.room.findMany({
            include: roomRelationsInclude,
            orderBy: { updatedAt: "desc" },
        });
        return rooms.map((room) => this.serializeRoom(room));
    }
    async getPublishedRoomBySlug(slug) {
        const room = await this.prisma.room.findFirst({
            where: {
                slug,
                status: client_1.RoomStatus.PUBLISHED,
            },
            include: roomRelationsInclude,
        });
        if (!room) {
            throw new common_1.NotFoundException("Room not found");
        }
        return this.serializeRoom(room);
    }
    async getManagedRoomById(id) {
        const room = await this.prisma.room.findUnique({
            where: { id },
            include: roomRelationsInclude,
        });
        if (!room) {
            throw new common_1.NotFoundException("Room not found");
        }
        return this.serializeRoom(room);
    }
    async createRoom(dto) {
        try {
            return await this.prisma.$transaction(async (tx) => {
                const room = await tx.room.create({
                    data: {
                        slug: this.normalizeSlug(dto.slug),
                        name: dto.name.trim(),
                        building: dto.building?.trim() || null,
                        shortDescription: dto.shortDescription.trim(),
                        description: dto.description.trim(),
                        basePrice: dto.basePrice,
                        currency: this.normalizeCurrency(dto.currency),
                        maxGuests: dto.maxGuests,
                        bedrooms: dto.bedrooms,
                        bathrooms: dto.bathrooms,
                        areaSquareMeters: dto.areaSquareMeters,
                        status: dto.status ?? client_1.RoomStatus.DRAFT,
                        images: dto.images?.length
                            ? {
                                create: dto.images.map((image, index) => ({
                                    url: image.url.trim(),
                                    alt: image.alt?.trim(),
                                    sortOrder: image.sortOrder ?? index,
                                })),
                            }
                            : undefined,
                    },
                });
                await this.replaceRoomAmenities(tx, room.id, dto.amenities);
                const hydratedRoom = await tx.room.findUniqueOrThrow({
                    where: { id: room.id },
                    include: roomRelationsInclude,
                });
                return this.serializeRoom(hydratedRoom);
            });
        }
        catch (error) {
            this.handleRoomMutationError(error);
        }
    }
    async updateRoom(id, dto) {
        await this.ensureRoomExists(id);
        try {
            return await this.prisma.$transaction(async (tx) => {
                await tx.room.update({
                    where: { id },
                    data: {
                        slug: dto.slug ? this.normalizeSlug(dto.slug) : undefined,
                        name: dto.name?.trim(),
                        building: dto.building !== undefined ? dto.building?.trim() || null : undefined,
                        shortDescription: dto.shortDescription?.trim(),
                        description: dto.description?.trim(),
                        basePrice: dto.basePrice,
                        currency: dto.currency ? this.normalizeCurrency(dto.currency) : undefined,
                        maxGuests: dto.maxGuests,
                        bedrooms: dto.bedrooms,
                        bathrooms: dto.bathrooms,
                        areaSquareMeters: dto.areaSquareMeters,
                        status: dto.status,
                    },
                });
                if (dto.images) {
                    await tx.roomImage.deleteMany({
                        where: { roomId: id },
                    });
                    if (dto.images.length) {
                        await tx.roomImage.createMany({
                            data: dto.images.map((image, index) => ({
                                roomId: id,
                                url: image.url.trim(),
                                alt: image.alt?.trim(),
                                sortOrder: image.sortOrder ?? index,
                            })),
                        });
                    }
                }
                if (dto.amenities) {
                    await this.replaceRoomAmenities(tx, id, dto.amenities);
                }
                const hydratedRoom = await tx.room.findUniqueOrThrow({
                    where: { id },
                    include: roomRelationsInclude,
                });
                return this.serializeRoom(hydratedRoom);
            });
        }
        catch (error) {
            this.handleRoomMutationError(error);
        }
    }
    async deleteRoom(id) {
        await this.ensureRoomExists(id);
        try {
            await this.prisma.room.delete({
                where: { id },
            });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                error.code === "P2003") {
                throw new common_1.ConflictException("Room cannot be deleted because it has related bookings");
            }
            throw error;
        }
        return {
            success: true,
        };
    }
    async ensureRoomExists(id) {
        const room = await this.prisma.room.findUnique({
            where: { id },
            select: { id: true },
        });
        if (!room) {
            throw new common_1.NotFoundException("Room not found");
        }
    }
    async replaceRoomAmenities(tx, roomId, amenities) {
        await tx.roomAmenity.deleteMany({
            where: { roomId },
        });
        if (!amenities?.length) {
            return;
        }
        const amenityIds = await Promise.all(amenities.map((amenity) => tx.amenity.upsert({
            where: {
                slug: this.normalizeSlug(amenity.slug),
            },
            update: {
                name: amenity.name.trim(),
            },
            create: {
                slug: this.normalizeSlug(amenity.slug),
                name: amenity.name.trim(),
            },
            select: { id: true },
        })));
        await tx.roomAmenity.createMany({
            data: amenityIds.map((amenity, index) => ({
                roomId,
                amenityId: amenity.id,
                sortOrder: amenities[index]?.sortOrder ?? index,
            })),
        });
    }
    normalizeSlug(value) {
        return value.trim().toLowerCase();
    }
    normalizeCurrency(value) {
        return value?.trim().toUpperCase() || "VND";
    }
    serializeRoom(room) {
        return {
            id: room.id,
            slug: room.slug,
            name: room.name,
            building: room.building,
            shortDescription: room.shortDescription,
            description: room.description,
            basePrice: room.basePrice,
            currency: room.currency,
            maxGuests: room.maxGuests,
            bedrooms: room.bedrooms,
            bathrooms: room.bathrooms,
            areaSquareMeters: room.areaSquareMeters,
            status: room.status,
            images: room.images,
            amenities: room.roomAmenities.map((item) => item.amenity),
            createdAt: room.createdAt,
            updatedAt: room.updatedAt,
        };
    }
    handleRoomMutationError(error) {
        if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
            error.code === "P2002") {
            throw new common_1.ConflictException("Room slug already exists");
        }
        throw error;
    }
};
exports.RoomsService = RoomsService;
exports.RoomsService = RoomsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], RoomsService);
