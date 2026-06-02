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
exports.MetricsController = void 0;
const common_1 = require("@nestjs/common");
const metrics_service_1 = require("./metrics.service");
const metrics_dto_1 = require("./metrics.dto");
let MetricsController = class MetricsController {
    constructor(metricsService) {
        this.metricsService = metricsService;
    }
    async recordMetrics(instanceId, dto) {
        return this.metricsService.recordMetrics(instanceId, dto);
    }
    async getMetrics(instanceId) {
        return this.metricsService.getLatestMetrics(instanceId);
    }
    async getAlerts(instanceId, includeResolved) {
        return this.metricsService.getAlerts(instanceId, includeResolved === 'true');
    }
    async updateAlertConfig(instanceId, dto) {
        return this.metricsService.updateAlertConfig(instanceId, dto);
    }
    async getAlertConfig(instanceId) {
        return this.metricsService.getAlertConfig(instanceId);
    }
    async resolveAlert(alertId) {
        return this.metricsService.resolveAlert(alertId);
    }
};
exports.MetricsController = MetricsController;
__decorate([
    (0, common_1.Post)('instances/:instanceId/metrics'),
    __param(0, (0, common_1.Param)('instanceId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, metrics_dto_1.CreateMetricDto]),
    __metadata("design:returntype", Promise)
], MetricsController.prototype, "recordMetrics", null);
__decorate([
    (0, common_1.Get)('instances/:instanceId/metrics'),
    __param(0, (0, common_1.Param)('instanceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MetricsController.prototype, "getMetrics", null);
__decorate([
    (0, common_1.Get)('instances/:instanceId/alerts'),
    __param(0, (0, common_1.Param)('instanceId')),
    __param(1, (0, common_1.Query)('includeResolved')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], MetricsController.prototype, "getAlerts", null);
__decorate([
    (0, common_1.Patch)('instances/:instanceId/alert-config'),
    __param(0, (0, common_1.Param)('instanceId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, metrics_dto_1.UpdateAlertConfigDto]),
    __metadata("design:returntype", Promise)
], MetricsController.prototype, "updateAlertConfig", null);
__decorate([
    (0, common_1.Get)('instances/:instanceId/alert-config'),
    __param(0, (0, common_1.Param)('instanceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MetricsController.prototype, "getAlertConfig", null);
__decorate([
    (0, common_1.Post)('alerts/:alertId/resolve'),
    __param(0, (0, common_1.Param)('alertId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MetricsController.prototype, "resolveAlert", null);
exports.MetricsController = MetricsController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [metrics_service_1.MetricsService])
], MetricsController);
//# sourceMappingURL=metrics.controller.js.map