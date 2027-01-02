import type { Request, Response } from "express";
import { AuthService } from "./auth.service";
export declare class AuthController {
    private readonly auth;
    constructor(auth: AuthService);
    register(body: unknown): Promise<{
        id: string;
        email: string;
        fullName: string;
    }>;
    login(body: unknown, response: Response): Promise<{
        user: {
            id: string;
            email: string;
            fullName: string;
            role: string;
        };
    }>;
    logout(request: Request, response: Response): Promise<{
        success: boolean;
    }>;
    me(request: Request): Promise<{
        id: string;
        email: string;
        fullName: string;
        role: import("@verilink/database").$Enums.Role;
    } | null>;
}
