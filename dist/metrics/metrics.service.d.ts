import { PrismaService } from '../common/prisma.service';
import { CreateMetricDto } from './metrics.dto';
export declare class MetricsService {
    private prisma;
    constructor(prisma: PrismaService);
    recordMetrics(instanceId: string, dto: CreateMetricDto): Promise<{
        success: boolean;
        metricId: string;
    }>;
    getLatestMetrics(instanceId: string): Promise<{
        id: string;
        instanceId: string;
        cpu: number;
        memoryUsed: number;
        memoryTotal: number;
        diskUsed: number;
        diskTotal: number;
        recordedAt: Date;
    }[]>;
    getAlertConfig(instanceId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        instanceId: string;
        cpuThreshold: number;
        memoryThreshold: number;
        diskThreshold: number;
        durationMinutes: number;
        notifyEmail: boolean;
        notifyTelegram: boolean;
        telegramChatId: string | null;
    }>;
    updateAlertConfig(instanceId: string, dto: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        instanceId: string;
        cpuThreshold: number;
        memoryThreshold: number;
        diskThreshold: number;
        durationMinutes: number;
        notifyEmail: boolean;
        notifyTelegram: boolean;
        telegramChatId: string | null;
    }>;
    testTelegram(instanceId: string): Promise<{
        success: boolean;
        message: any;
    }>;
    getAlerts(instanceId: string, includeResolved?: boolean): Promise<{
        id: string;
        createdAt: Date;
        instanceId: string;
        type: string;
        value: number;
        threshold: number;
        message: string;
        resolved: boolean;
        resolvedAt: Date | null;
    }[]>;
    resolveAlert(alertId: string): Promise<{
        id: string;
        createdAt: Date;
        instanceId: string;
        type: string;
        value: number;
        threshold: number;
        message: string;
        resolved: boolean;
        resolvedAt: Date | null;
    }>;
    private evaluateAlerts;
    private sendTelegramAlert;
    private cleanupOldMetrics;
}
