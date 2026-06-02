import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { CreateInstanceDto, UpdateInstanceDto } from './instances.dto';
import { encrypt, decrypt } from '../common/encryption';

@Injectable()
export class InstancesService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateInstanceDto) {
    const encryptedKey = encrypt(dto.apiKey);
    const encryptedSentinelToken = dto.sentinelToken ? encrypt(dto.sentinelToken) : null;
    
    return this.prisma.instance.create({
      data: {
        name: dto.name,
        url: dto.url,
        apiKey: encryptedKey,
        userId,
        sentinelUrl: dto.sentinelUrl || null,
        sentinelToken: encryptedSentinelToken,
      },
    });
  }

  async findAll(userId: string) {
    const instances = await this.prisma.instance.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });

    return instances.map(instance => ({
      ...instance,
      apiKey: decrypt(instance.apiKey),
      sentinelToken: instance.sentinelToken ? decrypt(instance.sentinelToken) : null,
    }));
  }

  async findOne(userId: string, id: string) {
    const instance = await this.prisma.instance.findFirst({
      where: { id, userId },
    });

    if (!instance) {
      throw new NotFoundException('Instance not found');
    }

    return {
      ...instance,
      apiKey: decrypt(instance.apiKey),
      sentinelToken: instance.sentinelToken ? decrypt(instance.sentinelToken) : null,
    };
  }

  async update(userId: string, id: string, dto: UpdateInstanceDto) {
    const instance = await this.prisma.instance.findFirst({
      where: { id, userId },
    });

    if (!instance) {
      throw new NotFoundException('Instance not found');
    }

    const data: any = {};
    if (dto.name) data.name = dto.name;
    if (dto.url) data.url = dto.url;
    if (dto.apiKey) data.apiKey = encrypt(dto.apiKey);
    if (dto.sentinelUrl !== undefined) data.sentinelUrl = dto.sentinelUrl;
    if (dto.sentinelToken) data.sentinelToken = encrypt(dto.sentinelToken);

    return this.prisma.instance.update({
      where: { id },
      data,
    });
  }

  async remove(userId: string, id: string) {
    const instance = await this.prisma.instance.findFirst({
      where: { id, userId },
    });

    if (!instance) {
      throw new NotFoundException('Instance not found');
    }

    await this.prisma.instance.delete({ where: { id } });
    return { message: 'Instance deleted' };
  }
}