import { UsersService } from './users.service';
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    getMe(req: any): Promise<{
        id: string;
        email: string;
        name: string;
    }>;
    updateMe(req: any, body: {
        name?: string;
    }): Promise<{
        email: string;
        password: string;
        name: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
