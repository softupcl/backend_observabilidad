export declare class CreateMetricDto {
    cpu: number;
    memoryUsed: number;
    memoryTotal: number;
    diskUsed: number;
    diskTotal: number;
}
export declare class UpdateAlertConfigDto {
    cpuThreshold?: number;
    memoryThreshold?: number;
    diskThreshold?: number;
    durationMinutes?: number;
    notifyEmail?: boolean;
    notifyTelegram?: boolean;
    telegramChatId?: string;
}
