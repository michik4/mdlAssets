import { Router, Request, Response } from "express";
import { APIResponse } from "@/types";

const router = Router();

router.get("/", (req: Request, res: Response) => {
    res.send({
        status: "OK",
        message: "Rest Api asset",
        data: { "author": "MDL team" },
        timestamp: new Date().toISOString()
    } as APIResponse);
});

router.get("/health", (req: Request, res: Response) => {
    res.send({
        status: "OK",
        message: "Server is running",
        timestamp: new Date().toISOString()
    } as APIResponse);
});

export default router;