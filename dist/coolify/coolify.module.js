"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoolifyModule = void 0;
const common_1 = require("@nestjs/common");
const coolify_controller_1 = require("./coolify.controller");
const coolify_service_1 = require("./coolify.service");
const prisma_service_1 = require("../common/prisma.service");
let CoolifyModule = class CoolifyModule {
};
exports.CoolifyModule = CoolifyModule;
exports.CoolifyModule = CoolifyModule = __decorate([
    (0, common_1.Module)({
        controllers: [coolify_controller_1.CoolifyController],
        providers: [coolify_service_1.CoolifyService, prisma_service_1.PrismaService],
        exports: [coolify_service_1.CoolifyService],
    })
], CoolifyModule);
//# sourceMappingURL=coolify.module.js.map