import { MetricsService } from './metrics.service';
import { CreateMetricDto, UpdateAlertConfigDto } from './metrics.dto';
export declare class MetricsController {
    private metricsService;
    constructor(metricsService: MetricsService);
    recordMetrics(instanceId: string, dto: CreateMetricDto): Promise<{
        success: boolean;
        metricId: string;
    }>;
    getMetrics(instanceId: string): Promise<{
        id: string;
        instanceId: string;
        cpu: number;
        memoryUsed: number;
        memoryTotal: number;
        diskUsed: number;
        diskTotal: number;
        recordedAt: Date;
    }[]>;
    getAlerts(instanceId: string, includeResolved?: string): Promise<{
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
    updateAlertConfig(instanceId: string, dto: UpdateAlertConfigDto): Promise<{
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
}
