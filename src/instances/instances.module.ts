import { Module } from '@nestjs/common';
import { InstancesController } from './instances.controller';
import { InstancesService } from './instances.service';
import { PrismaService } from '../common/prisma.service';

@Module({
  controllers: [InstancesController],
  providers: [InstancesService, PrismaService],
  exports: [InstancesService],
})
export class InstancesModule {}