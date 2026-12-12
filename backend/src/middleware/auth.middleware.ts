import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

import { verifyAccessToken } from "../auth/auth.utils.js";

export const authenticate = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
        res.status(401).json({
            message: "Authentication required"
        });
        return;
    }

    const accessToken = authHeader.slice(7);

    try {
        const payload = verifyAccessToken(accessToken);

        if (
            typeof payload.userId !== "number" ||
            !Number.isInteger(payload.userId)
        ) {
            res.status(401).json({
                message: "Invalid access token"
            });
            return;
        }

        req.userId = payload.userId;

        next();
    } catch (error) {
        if (error instanceof jwt.TokenExpiredError) {
            res.status(401).json({
                message: "Access token expired"
            });
            return;
        }

        res.status(401).json({
            message: "Invalid access token"
        });
    }
};