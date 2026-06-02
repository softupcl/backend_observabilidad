import { InstancesService } from './instances.service';
import { CreateInstanceDto, UpdateInstanceDto } from './instances.dto';
export declare class InstancesController {
    private instancesService;
    constructor(instancesService: InstancesService);
    create(req: any, dto: CreateInstanceDto): Promise<{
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
    findAll(req: any): Promise<{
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
    findOne(req: any, id: string): Promise<{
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
    update(req: any, id: string, dto: UpdateInstanceDto): Promise<{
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
    remove(req: any, id: string): Promise<{
        message: string;
    }>;
}
