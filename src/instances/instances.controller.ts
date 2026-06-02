import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { InstancesService } from './instances.service';
import { CreateInstanceDto, UpdateInstanceDto } from './instances.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('instances')
@UseGuards(JwtAuthGuard)
export class InstancesController {
  constructor(private instancesService: InstancesService) {}

  @Post()
  async create(@Request() req, @Body() dto: CreateInstanceDto) {
    return this.instancesService.create(req.user.sub, dto);
  }

  @Get()
  async findAll(@Request() req) {
    return this.instancesService.findAll(req.user.sub);
  }

  @Get(':id')
  async findOne(@Request() req, @Param('id') id: string) {
    return this.instancesService.findOne(req.user.sub, id);
  }

  @Patch(':id')
  async update(@Request() req, @Param('id') id: string, @Body() dto: UpdateInstanceDto) {
    return this.instancesService.update(req.user.sub, id, dto);
  }

  @Delete(':id')
  async remove(@Request() req, @Param('id') id: string) {
    return this.instancesService.remove(req.user.sub, id);
  }
}