import { AuthError } from "../auth/auth.service.js";
import type { Response } from 'express';

export function handleError(
    error: unknown,
    res: Response,
    fallbackMessage: string
): void {
    if (error instanceof AuthError) {
        res.status(error.statusCode).json({
            message: error.message
        });
        return;
    }

    console.error(error);

    res.status(500).json({
        message: fallbackMessage
    });
}