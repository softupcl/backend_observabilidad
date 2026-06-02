import { PrismaService } from '../common/prisma.service';
export declare class CoolifyService {
    private prisma;
    constructor(prisma: PrismaService);
    private getClient;
    getProjects(instanceId: string, userId: string): Promise<any>;
    getProject(instanceId: string, userId: string, uuid: string): Promise<any>;
    getServers(instanceId: string, userId: string): Promise<any>;
    getServer(instanceId: string, userId: string, uuid: string): Promise<any>;
    getServerResources(instanceId: string, userId: string, uuid: string): Promise<any>;
    getServerMetrics(instanceId: string, userId: string, uuid: string): Promise<any>;
    getApplications(instanceId: string, userId: string): Promise<any>;
    getApplication(instanceId: string, userId: string, uuid: string): Promise<any>;
    getServices(instanceId: string, userId: string): Promise<any>;
    getService(instanceId: string, userId: string, uuid: string): Promise<any>;
    getDatabases(instanceId: string, userId: string): Promise<any>;
    getDatabase(instanceId: string, userId: string, uuid: string): Promise<any>;
    getResources(instanceId: string, userId: string): Promise<any>;
    getServerByUuid(instanceId: string, userId: string, uuid: string): Promise<any>;
}
