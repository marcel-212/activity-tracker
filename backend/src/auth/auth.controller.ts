
import type { Request, Response } from "express";

import { AuthService, AuthError } from "./auth.service.js";
import { setAuthCookies, clearAuthCookies } from "./auth.cookies.js";

import type { LoginDto } from "./dto/login.dto.js";
import type { RegisterDto } from "./dto/register.dto.js";

export class AuthController {
    private authService = new AuthService();

    register = async (
        req: Request<{}, {}, RegisterDto>,
        res: Response
    ): Promise<void> => {
        try {
            const result = await this.authService.register(req.body);

            const tokens = await this.authService.login({
                login: req.body.login,
                password: req.body.password
            })

            setAuthCookies(
                res, 
                tokens.accessToken,
                tokens.refreshToken
            )

            res.status(201).json({
                message: "Registration successful",
                userId: result.userId
            });
        } catch (error) {
            this.handleError(error, res, "Registration failed");
        }
    };

    login = async (
        req: Request<{}, {}, LoginDto>,
        res: Response
    ): Promise<void> => {
        try {
            const result = await this.authService.login(req.body);

            setAuthCookies(
                res,
                result.accessToken,
                result.refreshToken
            );

            res.status(200).json({
                message: "Login successful",
                userId: result.userId
            });
        } catch (error) {
            this.handleError(error, res, "Login failed");
        }
    };

    refresh = async (
        req: Request,
        res: Response
    ): Promise<void> => {
        try {
            const refreshToken = req.cookies?.refreshToken;

            if (!refreshToken) {
                res.status(401).json({
                    message: "Refresh token missing"
                });
                return;
            }

            const result = await this.authService.refresh(refreshToken);

            setAuthCookies(
                res,
                result.accessToken,
                result.refreshToken
            );

            res.status(200).json({
                message: "Token refreshed"
            });
        } catch (error) {
            clearAuthCookies(res);
            this.handleError(error, res, "Token refresh failed");
        }
    };

    logout = async (
        req: Request,
        res: Response
    ): Promise<void> => {
        try {
            await this.authService.logout(req.cookies?.refreshToken);

            clearAuthCookies(res);

            res.status(200).json({
                message: "Logout successful"
            });
        } catch (error) {
            this.handleError(error, res, "Logout failed");
        }
    };

    me = async (
        req: Request,
        res: Response
    ): Promise<void> => {
        try {
            if (!req.userId) {
                res.status(401).json({
                    message: "Unauthorized"
                });
                return;
            }

            const user = await this.authService.me(req.userId);

            res.status(200).json(user);
        } catch (error) {
            this.handleError(error, res, "Failed to get user");
        }
    };

    private handleError(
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
}
