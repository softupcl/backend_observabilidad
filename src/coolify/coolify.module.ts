import { Module } from '@nestjs/common';
import { CoolifyController } from './coolify.controller';
import { CoolifyService } from './coolify.service';
import { PrismaService } from '../common/prisma.service';

@Module({
  controllers: [CoolifyController],
  providers: [CoolifyService, PrismaService],
  exports: [CoolifyService],
})
export class CoolifyModule {}