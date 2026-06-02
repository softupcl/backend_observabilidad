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
exports.MetricsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../common/prisma.service");
const axios_1 = require("axios");
let MetricsService = class MetricsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async recordMetrics(instanceId, dto) {
        const apiSecret = process.env.AGENT_API_SECRET;
        if (apiSecret) {
        }
        const instance = await this.prisma.instance.findFirst({
            where: { id: instanceId },
            include: { alertConfig: true },
        });
        if (!instance) {
            throw new common_1.NotFoundException('Instance not found');
        }
        const metric = await this.prisma.metric.create({
            data: {
                instanceId,
                cpu: dto.cpu,
                memoryUsed: dto.memoryUsed,
                memoryTotal: dto.memoryTotal,
                diskUsed: dto.diskUsed,
                diskTotal: dto.diskTotal,
            },
        });
        if (instance.alertConfig) {
            await this.evaluateAlerts(instance, metric, instance.alertConfig);
        }
        await this.cleanupOldMetrics(instanceId);
        return { success: true, metricId: metric.id };
    }
    async getLatestMetrics(instanceId) {
        const instance = await this.prisma.instance.findFirst({
            where: { id: instanceId },
        });
        if (!instance) {
            throw new common_1.NotFoundException('Instance not found');
        }
        const metrics = await this.prisma.metric.findMany({
            where: { instanceId },
            orderBy: { recordedAt: 'desc' },
            take: 100,
        });
        return metrics;
    }
    async getAlertConfig(instanceId) {
        const instance = await this.prisma.instance.findFirst({
            where: { id: instanceId },
            include: { alertConfig: true },
        });
        if (!instance) {
            throw new common_1.NotFoundException('Instance not found');
        }
        if (!instance.alertConfig) {
            return this.prisma.alertConfig.create({
                data: { instanceId },
            });
        }
        return instance.alertConfig;
    }
    async updateAlertConfig(instanceId, dto) {
        const instance = await this.prisma.instance.findFirst({
            where: { id: instanceId },
        });
        if (!instance) {
            throw new common_1.NotFoundException('Instance not found');
        }
        let config = await this.prisma.alertConfig.findUnique({
            where: { instanceId },
        });
        if (!config) {
            config = await this.prisma.alertConfig.create({
                data: { instanceId },
            });
        }
        return this.prisma.alertConfig.update({
            where: { instanceId },
            data: {
                cpuThreshold: dto.cpuThreshold ?? config.cpuThreshold,
                memoryThreshold: dto.memoryThreshold ?? config.memoryThreshold,
                diskThreshold: dto.diskThreshold ?? config.diskThreshold,
                durationMinutes: dto.durationMinutes ?? config.durationMinutes,
                notifyEmail: dto.notifyEmail ?? config.notifyEmail,
                notifyTelegram: dto.notifyTelegram ?? config.notifyTelegram,
                telegramChatId: dto.telegramChatId !== undefined ? dto.telegramChatId : config.telegramChatId,
            },
        });
    }
    async testTelegram(instanceId) {
        const botToken = process.env.TELEGRAM_BOT_TOKEN;
        const chatId = process.env.TELEGRAM_DEFAULT_CHAT_ID;
        if (!botToken || !chatId) {
            return { success: false, message: 'TELEGRAM_BOT_TOKEN or TELEGRAM_DEFAULT_CHAT_ID not configured' };
        }
        try {
            await axios_1.default.post(`https://api.telegram.org/bot${botToken}/sendMessage`, {
                chat_id: chatId,
                text: '✅ *MonitorCoolify* - Prueba de conexión exitosa. Tu bot está configurado correctamente.',
                parse_mode: 'Markdown',
            });
            return { success: true, message: 'Test message sent successfully' };
        }
        catch (error) {
            return { success: false, message: error.response?.data?.description || error.message };
        }
    }
    async getAlerts(instanceId, includeResolved = false) {
        const where = { instanceId };
        if (!includeResolved) {
            where.resolved = false;
        }
        return this.prisma.alert.findMany({
            where,
            orderBy: { createdAt: 'desc' },
            take: 50,
        });
    }
    async resolveAlert(alertId) {
        return this.prisma.alert.update({
            where: { id: alertId },
            data: { resolved: true, resolvedAt: new Date() },
        });
    }
    async evaluateAlerts(instance, metric, config) {
        const alerts = [];
        const now = new Date();
        const durationMs = config.durationMinutes * 60 * 1000;
        const since = new Date(now.getTime() - durationMs);
        const recentMetrics = await this.prisma.metric.findMany({
            where: {
                instanceId: instance.id,
                recordedAt: { gte: since },
            },
            orderBy: { recordedAt: 'desc' },
        });
        if (recentMetrics.length === 0)
            return;
        const memoryPercent = (metric.memoryUsed / metric.memoryTotal) * 100;
        const diskPercent = (metric.diskUsed / metric.diskTotal) * 100;
        if (metric.cpu > config.cpuThreshold) {
            const highCpuCount = recentMetrics.filter(m => m.cpu > config.cpuThreshold).length;
            if (highCpuCount === recentMetrics.length) {
                alerts.push({
                    type: 'cpu',
                    value: metric.cpu,
                    threshold: config.cpuThreshold,
                    message: `CPU alto: ${metric.cpu.toFixed(1)}% (umbral: ${config.cpuThreshold}%)`,
                });
            }
        }
        if (memoryPercent > config.memoryThreshold) {
            const highMemCount = recentMetrics.filter(m => {
                const mp = (m.memoryUsed / m.memoryTotal) * 100;
                return mp > config.memoryThreshold;
            }).length;
            if (highMemCount === recentMetrics.length) {
                alerts.push({
                    type: 'memory',
                    value: memoryPercent,
                    threshold: config.memoryThreshold,
                    message: `Memoria alta: ${memoryPercent.toFixed(1)}% (umbral: ${config.memoryThreshold}%)`,
                });
            }
        }
        if (diskPercent > config.diskThreshold) {
            alerts.push({
                type: 'disk',
                value: diskPercent,
                threshold: config.diskThreshold,
                message: `Disco alto: ${diskPercent.toFixed(1)}% (umbral: ${config.diskThreshold}%)`,
            });
        }
        for (const alert of alerts) {
            const existingAlert = await this.prisma.alert.findFirst({
                where: {
                    instanceId: instance.id,
                    type: alert.type,
                    resolved: false,
                },
            });
            if (!existingAlert) {
                await this.prisma.alert.create({
                    data: {
                        instanceId: instance.id,
                        type: alert.type,
                        value: alert.value,
                        threshold: alert.threshold,
                        message: alert.message,
                    },
                });
                if (config.notifyTelegram) {
                    await this.sendTelegramAlert(instance, alert);
                }
            }
        }
    }
    async sendTelegramAlert(instance, alert) {
        const botToken = process.env.TELEGRAM_BOT_TOKEN;
        const chatId = instance.alertConfig?.telegramChatId || process.env.TELEGRAM_DEFAULT_CHAT_ID;
        if (!botToken || !chatId) {
            console.log(`[Telegram Alert] ${instance.name}: ${alert.message} (TELEGRAM_BOT_TOKEN or TELEGRAM_DEFAULT_CHAT_ID not configured)`);
            return;
        }
        const message = `🚨 *Alerta MonitorCoolify*\n\n*Instancia:* ${instance.name}\n*Alerta:* ${alert.message}\n*Hora:* ${new Date().toISOString()}`;
        try {
            await axios_1.default.post(`https://api.telegram.org/bot${botToken}/sendMessage`, {
                chat_id: chatId,
                text: message,
                parse_mode: 'Markdown',
            });
            console.log(`[Telegram Alert] Sent alert for ${instance.name}: ${alert.message}`);
        }
        catch (error) {
            console.error(`[Telegram Alert] Error sending alert:`, error.message);
        }
    }
    async cleanupOldMetrics(instanceId) {
        const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
        await this.prisma.metric.deleteMany({
            where: {
                instanceId,
                recordedAt: { lt: oneDayAgo },
            },
        });
    }
};
exports.MetricsService = MetricsService;
exports.MetricsService = MetricsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MetricsService);
//# sourceMappingURL=metrics.service.js.map