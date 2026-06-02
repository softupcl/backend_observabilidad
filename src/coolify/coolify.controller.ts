import { Controller, Get, Param, UseGuards, Request } from '@nestjs/common';
import { CoolifyService } from './coolify.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('coolify')
@UseGuards(JwtAuthGuard)
export class CoolifyController {
  constructor(private coolifyService: CoolifyService) {}

  @Get(':instanceId/projects')
  async getProjects(@Request() req, @Param('instanceId') instanceId: string) {
    return this.coolifyService.getProjects(instanceId, req.user.sub);
  }

  @Get(':instanceId/projects/:uuid')
  async getProject(@Request() req, @Param('instanceId') instanceId: string, @Param('uuid') uuid: string) {
    return this.coolifyService.getProject(instanceId, req.user.sub, uuid);
  }

  @Get(':instanceId/servers')
  async getServers(@Request() req, @Param('instanceId') instanceId: string) {
    return this.coolifyService.getServers(instanceId, req.user.sub);
  }

  @Get(':instanceId/servers/:uuid')
  async getServer(@Request() req, @Param('instanceId') instanceId: string, @Param('uuid') uuid: string) {
    return this.coolifyService.getServer(instanceId, req.user.sub, uuid);
  }

  @Get(':instanceId/servers/:uuid/resources')
  async getServerResources(@Request() req, @Param('instanceId') instanceId: string, @Param('uuid') uuid: string) {
    return this.coolifyService.getServerResources(instanceId, req.user.sub, uuid);
  }

  @Get(':instanceId/servers/:uuid/metrics')
  async getServerMetrics(@Request() req, @Param('instanceId') instanceId: string, @Param('uuid') uuid: string) {
    return this.coolifyService.getServerMetrics(instanceId, req.user.sub, uuid);
  }

  @Get(':instanceId/applications')
  async getApplications(@Request() req, @Param('instanceId') instanceId: string) {
    return this.coolifyService.getApplications(instanceId, req.user.sub);
  }

  @Get(':instanceId/applications/:uuid')
  async getApplication(@Request() req, @Param('instanceId') instanceId: string, @Param('uuid') uuid: string) {
    return this.coolifyService.getApplication(instanceId, req.user.sub, uuid);
  }

  @Get(':instanceId/services')
  async getServices(@Request() req, @Param('instanceId') instanceId: string) {
    return this.coolifyService.getServices(instanceId, req.user.sub);
  }

  @Get(':instanceId/services/:uuid')
  async getService(@Request() req, @Param('instanceId') instanceId: string, @Param('uuid') uuid: string) {
    return this.coolifyService.getService(instanceId, req.user.sub, uuid);
  }

  @Get(':instanceId/databases')
  async getDatabases(@Request() req, @Param('instanceId') instanceId: string) {
    return this.coolifyService.getDatabases(instanceId, req.user.sub);
  }

  @Get(':instanceId/databases/:uuid')
  async getDatabase(@Request() req, @Param('instanceId') instanceId: string, @Param('uuid') uuid: string) {
    return this.coolifyService.getDatabase(instanceId, req.user.sub, uuid);
  }

  @Get(':instanceId/resources')
  async getResources(@Request() req, @Param('instanceId') instanceId: string) {
    return this.coolifyService.getResources(instanceId, req.user.sub);
  }
}