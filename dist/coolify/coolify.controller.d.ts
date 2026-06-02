import { CoolifyService } from './coolify.service';
export declare class CoolifyController {
    private coolifyService;
    constructor(coolifyService: CoolifyService);
    getProjects(req: any, instanceId: string): Promise<any>;
    getProject(req: any, instanceId: string, uuid: string): Promise<any>;
    getServers(req: any, instanceId: string): Promise<any>;
    getServer(req: any, instanceId: string, uuid: string): Promise<any>;
    getServerResources(req: any, instanceId: string, uuid: string): Promise<any>;
    getServerMetrics(req: any, instanceId: string, uuid: string): Promise<any>;
    getApplications(req: any, instanceId: string): Promise<any>;
    getApplication(req: any, instanceId: string, uuid: string): Promise<any>;
    getServices(req: any, instanceId: string): Promise<any>;
    getService(req: any, instanceId: string, uuid: string): Promise<any>;
    getDatabases(req: any, instanceId: string): Promise<any>;
    getDatabase(req: any, instanceId: string, uuid: string): Promise<any>;
    getResources(req: any, instanceId: string): Promise<any>;
}
