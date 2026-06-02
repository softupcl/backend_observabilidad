import { Controller, Get, Post, Patch, Body, Param, Query, UseGuards, Request, Headers } from '@nestjs/common';
import { MetricsService } from './metrics.service';
import { CreateMetricDto, UpdateAlertConfigDto } from './metrics.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller()
export class MetricsController {
  constructor(private metricsService: MetricsService) {}

  @Post('instances/:instanceId/metrics')
  async recordMetrics(@Param('instanceId') instanceId: string, @Body() dto: CreateMetricDto) {
    return this.metricsService.recordMetrics(instanceId, dto);
  }

  @Get('instances/:instanceId/metrics')
  async getMetrics(@Param('instanceId') instanceId: string) {
    return this.metricsService.getLatestMetrics(instanceId);
  }

  @Get('instances/:instanceId/alerts')
  async getAlerts(@Param('instanceId') instanceId: string, @Query('includeResolved') includeResolved?: string) {
    return this.metricsService.getAlerts(instanceId, includeResolved === 'true');
  }

  @Patch('instances/:instanceId/alert-config')
  async updateAlertConfig(@Param('instanceId') instanceId: string, @Body() dto: UpdateAlertConfigDto) {
    return this.metricsService.updateAlertConfig(instanceId, dto);
  }

  @Get('instances/:instanceId/alert-config')
  async getAlertConfig(@Param('instanceId') instanceId: string) {
    return this.metricsService.getAlertConfig(instanceId);
  }

  @Post('alerts/:alertId/resolve')
  async resolveAlert(@Param('alertId') alertId: string) {
    return this.metricsService.resolveAlert(alertId);
  }
}