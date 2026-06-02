import { PrismaService } from '../common/prisma.service';
import { CreateInstanceDto, UpdateInstanceDto } from './instances.dto';
export declare class InstancesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: string, dto: CreateInstanceDto): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        url: string;
        apiKey: string;
        sentinelUrl: string | null;
        sentinelToken: string | null;
        contaboClientId: string | null;
        contaboClientSecret: string | null;
        contaboApiUser: string | null;
        contaboApiPassword: string | null;
        userId: string;
    }>;
    findAll(userId: string): Promise<{
        apiKey: string;
        sentinelToken: string;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        url: string;
        sentinelUrl: string | null;
        contaboClientId: string | null;
        contaboClientSecret: string | null;
        contaboApiUser: string | null;
        contaboApiPassword: string | null;
        userId: string;
    }[]>;
    findOne(userId: string, id: string): Promise<{
        apiKey: string;
        sentinelToken: string;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        url: string;
        sentinelUrl: string | null;
        contaboClientId: string | null;
        contaboClientSecret: string | null;
        contaboApiUser: string | null;
        contaboApiPassword: string | null;
        userId: string;
    }>;
    update(userId: string, id: string, dto: UpdateInstanceDto): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        url: string;
        apiKey: string;
        sentinelUrl: string | null;
        sentinelToken: string | null;
        contaboClientId: string | null;
        contaboClientSecret: string | null;
        contaboApiUser: string | null;
        contaboApiPassword: string | null;
        userId: string;
    }>;
    remove(userId: string, id: string): Promise<{
        message: string;
    }>;
}
