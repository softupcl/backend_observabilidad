import { IsNumber, IsNotEmpty, Min, Max, IsBoolean, IsString, IsOptional } from 'class-validator';

export class CreateMetricDto {
  @IsNumber()
  @IsNotEmpty()
  cpu: number;

  @IsNumber()
  @IsNotEmpty()
  memoryUsed: number;

  @IsNumber()
  @IsNotEmpty()
  memoryTotal: number;

  @IsNumber()
  @IsNotEmpty()
  diskUsed: number;

  @IsNumber()
  @IsNotEmpty()
  diskTotal: number;
}

export class UpdateAlertConfigDto {
  @IsNumber()
  @Min(0)
  @Max(100)
  @IsOptional()
  cpuThreshold?: number;

  @IsNumber()
  @Min(0)
  @Max(100)
  @IsOptional()
  memoryThreshold?: number;

  @IsNumber()
  @Min(0)
  @Max(100)
  @IsOptional()
  diskThreshold?: number;

  @IsNumber()
  @Min(1)
  @Max(60)
  @IsOptional()
  durationMinutes?: number;

  @IsBoolean()
  @IsOptional()
  notifyEmail?: boolean;

  @IsBoolean()
  @IsOptional()
  notifyTelegram?: boolean;

  @IsString()
  @IsOptional()
  telegramChatId?: string;
}