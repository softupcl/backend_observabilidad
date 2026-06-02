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
exports.CoolifyService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../common/prisma.service");
const encryption_1 = require("../common/encryption");
const axios_1 = require("axios");
let CoolifyService = class CoolifyService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getClient(instanceId, userId) {
        const instance = await this.prisma.instance.findFirst({
            where: { id: instanceId, userId },
        });
        if (!instance) {
            throw new common_1.NotFoundException('Instance not found');
        }
        const apiKey = (0, encryption_1.decrypt)(instance.apiKey);
        const baseURL = instance.url.replace(/\/$/, '') + '/api/v1';
        return {
            client: axios_1.default.create({
                baseURL,
                headers: {
                    Authorization: `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                },
                timeout: 30000,
            }),
            instance,
        };
    }
    async getProjects(instanceId, userId) {
        const { client } = await this.getClient(instanceId, userId);
        const response = await client.get('/projects');
        return response.data;
    }
    async getProject(instanceId, userId, uuid) {
        const { client } = await this.getClient(instanceId, userId);
        const response = await client.get(`/projects/${uuid}`);
        return response.data;
    }
    async getServers(instanceId, userId) {
        const { client } = await this.getClient(instanceId, userId);
        const response = await client.get('/servers');
        return response.data;
    }
    async getServer(instanceId, userId, uuid) {
        const { client } = await this.getClient(instanceId, userId);
        const response = await client.get(`/servers/${uuid}`);
        return response.data;
    }
    async getServerResources(instanceId, userId, uuid) {
        const { client } = await this.getClient(instanceId, userId);
        const response = await client.get(`/servers/${uuid}/resources`);
        return response.data;
    }
    async getServerMetrics(instanceId, userId, uuid) {
        const { client, instance } = await this.getClient(instanceId, userId);
        const serverResponse = await client.get(`/servers/${uuid}`);
        const server = serverResponse.data;
        const settings = server.settings || {};
        if (!settings.is_sentinel_enabled) {
            return {
                cpu: 0,
                memory: { used: 0, total: 0, percent: 0 },
                disk: { used: 0, total: 0, percent: 0 },
                error: 'Sentinel is not enabled on this server',
            };
        }
        const sentinelUrl = settings.sentinel_custom_url || instance.sentinelUrl || 'http://host.docker.internal:8000';
        const sentinelToken = settings.sentinel_token || instance.sentinelToken;
        if (!sentinelToken) {
            return {
                cpu: 0,
                memory: { used: 0, total: 0, percent: 0 },
                disk: { used: 0, total: 0, percent: 0 },
                error: 'Sentinel token not available',
            };
        }
        try {
            const sentinelResponse = await axios_1.default.get(`${sentinelUrl}/api/system`, {
                headers: {
                    Authorization: `Bearer ${sentinelToken}`,
                },
                timeout: 5000,
            });
            return sentinelResponse.data;
        }
        catch (error) {
            console.error('Sentinel metrics error:', error.message);
            return {
                cpu: 0,
                memory: { used: 0, total: 0, percent: 0 },
                disk: { used: 0, total: 0, percent: 0 },
                error: 'Unable to connect to Sentinel. Make sure Sentinel is running and accessible from your network.',
            };
        }
    }
    async getApplications(instanceId, userId) {
        const { client } = await this.getClient(instanceId, userId);
        const response = await client.get('/applications');
        return response.data;
    }
    async getApplication(instanceId, userId, uuid) {
        const { client } = await this.getClient(instanceId, userId);
        const response = await client.get(`/applications/${uuid}`);
        return response.data;
    }
    async getServices(instanceId, userId) {
        const { client } = await this.getClient(instanceId, userId);
        const response = await client.get('/services');
        return response.data;
    }
    async getService(instanceId, userId, uuid) {
        const { client } = await this.getClient(instanceId, userId);
        const response = await client.get(`/services/${uuid}`);
        return response.data;
    }
    async getDatabases(instanceId, userId) {
        const { client } = await this.getClient(instanceId, userId);
        const response = await client.get('/databases');
        return response.data;
    }
    async getDatabase(instanceId, userId, uuid) {
        const { client } = await this.getClient(instanceId, userId);
        const response = await client.get(`/databases/${uuid}`);
        return response.data;
    }
    async getResources(instanceId, userId) {
        const { client } = await this.getClient(instanceId, userId);
        const response = await client.get('/resources');
        return response.data;
    }
    async getServerByUuid(instanceId, userId, uuid) {
        const { client } = await this.getClient(instanceId, userId);
        const [serverResponse, resourcesResponse] = await Promise.all([
            client.get(`/servers/${uuid}`),
            client.get(`/servers/${uuid}/resources`).catch(() => ({ data: [] })),
        ]);
        const server = serverResponse.data;
        return {
            ...server,
            resources: resourcesResponse.data || [],
        };
    }
};
exports.CoolifyService = CoolifyService;
exports.CoolifyService = CoolifyService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CoolifyService);
//# sourceMappingURL=coolify.service.js.map