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
exports.InstancesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../common/prisma.service");
const encryption_1 = require("../common/encryption");
let InstancesService = class InstancesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, dto) {
        const encryptedKey = (0, encryption_1.encrypt)(dto.apiKey);
        const encryptedSentinelToken = dto.sentinelToken ? (0, encryption_1.encrypt)(dto.sentinelToken) : null;
        return this.prisma.instance.create({
            data: {
                name: dto.name,
                url: dto.url,
                apiKey: encryptedKey,
                userId,
                sentinelUrl: dto.sentinelUrl || null,
                sentinelToken: encryptedSentinelToken,
            },
        });
    }
    async findAll(userId) {
        const instances = await this.prisma.instance.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
        return instances.map(instance => ({
            ...instance,
            apiKey: (0, encryption_1.decrypt)(instance.apiKey),
            sentinelToken: instance.sentinelToken ? (0, encryption_1.decrypt)(instance.sentinelToken) : null,
        }));
    }
    async findOne(userId, id) {
        const instance = await this.prisma.instance.findFirst({
            where: { id, userId },
        });
        if (!instance) {
            throw new common_1.NotFoundException('Instance not found');
        }
        return {
            ...instance,
            apiKey: (0, encryption_1.decrypt)(instance.apiKey),
            sentinelToken: instance.sentinelToken ? (0, encryption_1.decrypt)(instance.sentinelToken) : null,
        };
    }
    async update(userId, id, dto) {
        const instance = await this.prisma.instance.findFirst({
            where: { id, userId },
        });
        if (!instance) {
            throw new common_1.NotFoundException('Instance not found');
        }
        const data = {};
        if (dto.name)
            data.name = dto.name;
        if (dto.url)
            data.url = dto.url;
        if (dto.apiKey)
            data.apiKey = (0, encryption_1.encrypt)(dto.apiKey);
        if (dto.sentinelUrl !== undefined)
            data.sentinelUrl = dto.sentinelUrl;
        if (dto.sentinelToken)
            data.sentinelToken = (0, encryption_1.encrypt)(dto.sentinelToken);
        return this.prisma.instance.update({
            where: { id },
            data,
        });
    }
    async remove(userId, id) {
        const instance = await this.prisma.instance.findFirst({
            where: { id, userId },
        });
        if (!instance) {
            throw new common_1.NotFoundException('Instance not found');
        }
        await this.prisma.instance.delete({ where: { id } });
        return { message: 'Instance deleted' };
    }
};
exports.InstancesService = InstancesService;
exports.InstancesService = InstancesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], InstancesService);
//# sourceMappingURL=instances.service.js.map