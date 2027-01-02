import type { Request, Response } from "express";
import { GuestUsageService } from "./guest.service";
export declare class GuestController {
    private readonly usage;
    constructor(usage: GuestUsageService);
    status(request: Request): Promise<{
        consumed: boolean;
    }>;
    consume(request: Request, response: Response): Promise<{
        consumed: boolean;
    }>;
}
