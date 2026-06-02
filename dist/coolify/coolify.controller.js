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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoolifyController = void 0;
const common_1 = require("@nestjs/common");
const coolify_service_1 = require("./coolify.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
let CoolifyController = class CoolifyController {
    constructor(coolifyService) {
        this.coolifyService = coolifyService;
    }
    async getProjects(req, instanceId) {
        return this.coolifyService.getProjects(instanceId, req.user.sub);
    }
    async getProject(req, instanceId, uuid) {
        return this.coolifyService.getProject(instanceId, req.user.sub, uuid);
    }
    async getServers(req, instanceId) {
        return this.coolifyService.getServers(instanceId, req.user.sub);
    }
    async getServer(req, instanceId, uuid) {
        return this.coolifyService.getServer(instanceId, req.user.sub, uuid);
    }
    async getServerResources(req, instanceId, uuid) {
        return this.coolifyService.getServerResources(instanceId, req.user.sub, uuid);
    }
    async getServerMetrics(req, instanceId, uuid) {
        return this.coolifyService.getServerMetrics(instanceId, req.user.sub, uuid);
    }
    async getApplications(req, instanceId) {
        return this.coolifyService.getApplications(instanceId, req.user.sub);
    }
    async getApplication(req, instanceId, uuid) {
        return this.coolifyService.getApplication(instanceId, req.user.sub, uuid);
    }
    async getServices(req, instanceId) {
        return this.coolifyService.getServices(instanceId, req.user.sub);
    }
    async getService(req, instanceId, uuid) {
        return this.coolifyService.getService(instanceId, req.user.sub, uuid);
    }
    async getDatabases(req, instanceId) {
        return this.coolifyService.getDatabases(instanceId, req.user.sub);
    }
    async getDatabase(req, instanceId, uuid) {
        return this.coolifyService.getDatabase(instanceId, req.user.sub, uuid);
    }
    async getResources(req, instanceId) {
        return this.coolifyService.getResources(instanceId, req.user.sub);
    }
};
exports.CoolifyController = CoolifyController;
__decorate([
    (0, common_1.Get)(':instanceId/projects'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('instanceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], CoolifyController.prototype, "getProjects", null);
__decorate([
    (0, common_1.Get)(':instanceId/projects/:uuid'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('instanceId')),
    __param(2, (0, common_1.Param)('uuid')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], CoolifyController.prototype, "getProject", null);
__decorate([
    (0, common_1.Get)(':instanceId/servers'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('instanceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], CoolifyController.prototype, "getServers", null);
__decorate([
    (0, common_1.Get)(':instanceId/servers/:uuid'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('instanceId')),
    __param(2, (0, common_1.Param)('uuid')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], CoolifyController.prototype, "getServer", null);
__decorate([
    (0, common_1.Get)(':instanceId/servers/:uuid/resources'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('instanceId')),
    __param(2, (0, common_1.Param)('uuid')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], CoolifyController.prototype, "getServerResources", null);
__decorate([
    (0, common_1.Get)(':instanceId/servers/:uuid/metrics'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('instanceId')),
    __param(2, (0, common_1.Param)('uuid')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], CoolifyController.prototype, "getServerMetrics", null);
__decorate([
    (0, common_1.Get)(':instanceId/applications'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('instanceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], CoolifyController.prototype, "getApplications", null);
__decorate([
    (0, common_1.Get)(':instanceId/applications/:uuid'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('instanceId')),
    __param(2, (0, common_1.Param)('uuid')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], CoolifyController.prototype, "getApplication", null);
__decorate([
    (0, common_1.Get)(':instanceId/services'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('instanceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], CoolifyController.prototype, "getServices", null);
__decorate([
    (0, common_1.Get)(':instanceId/services/:uuid'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('instanceId')),
    __param(2, (0, common_1.Param)('uuid')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], CoolifyController.prototype, "getService", null);
__decorate([
    (0, common_1.Get)(':instanceId/databases'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('instanceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], CoolifyController.prototype, "getDatabases", null);
__decorate([
    (0, common_1.Get)(':instanceId/databases/:uuid'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('instanceId')),
    __param(2, (0, common_1.Param)('uuid')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], CoolifyController.prototype, "getDatabase", null);
__decorate([
    (0, common_1.Get)(':instanceId/resources'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('instanceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], CoolifyController.prototype, "getResources", null);
exports.CoolifyController = CoolifyController = __decorate([
    (0, common_1.Controller)('coolify'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [coolify_service_1.CoolifyService])
], CoolifyController);
//# sourceMappingURL=coolify.controller.js.map