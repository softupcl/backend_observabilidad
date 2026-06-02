import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { InstancesModule } from './instances/instances.module';
import { CoolifyModule } from './coolify/coolify.module';
import { UsersModule } from './users/users.module';
import { MetricsModule } from './metrics/metrics.module';
import { PrismaService } from './common/prisma.service';

@Module({
  imports: [AuthModule, InstancesModule, CoolifyModule, UsersModule, MetricsModule],
  providers: [PrismaService],
})
export class AppModule {}