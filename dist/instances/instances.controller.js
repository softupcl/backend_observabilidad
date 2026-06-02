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
exports.InstancesController = void 0;
const common_1 = require("@nestjs/common");
const instances_service_1 = require("./instances.service");
const instances_dto_1 = require("./instances.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
let InstancesController = class InstancesController {
    constructor(instancesService) {
        this.instancesService = instancesService;
    }
    async create(req, dto) {
        return this.instancesService.create(req.user.sub, dto);
    }
    async findAll(req) {
        return this.instancesService.findAll(req.user.sub);
    }
    async findOne(req, id) {
        return this.instancesService.findOne(req.user.sub, id);
    }
    async update(req, id, dto) {
        return this.instancesService.update(req.user.sub, id, dto);
    }
    async remove(req, id) {
        return this.instancesService.remove(req.user.sub, id);
    }
};
exports.InstancesController = InstancesController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, instances_dto_1.CreateInstanceDto]),
    __metadata("design:returntype", Promise)
], InstancesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InstancesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], InstancesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, instances_dto_1.UpdateInstanceDto]),
    __metadata("design:returntype", Promise)
], InstancesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], InstancesController.prototype, "remove", null);
exports.InstancesController = InstancesController = __decorate([
    (0, common_1.Controller)('instances'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [instances_service_1.InstancesService])
], InstancesController);
//# sourceMappingURL=instances.controller.js.map