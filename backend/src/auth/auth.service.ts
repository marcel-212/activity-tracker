
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import db from "../config/db.js";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken, hashRefreshToken } from "./auth.utils.js";

import type { LoginDto } from "./dto/login.dto.js";
import type { RegisterDto } from "./dto/register.dto.js";
import { or } from "@prisma/orm-postgres/orm-client";

export class AuthService {
    async register(data: RegisterDto) {
        const existingUser = await db.orm.public.User
            .where((user) =>
                or(
                    user.Login.eq(data.login),
                    user.Email.eq(data.email)
                )
            )
            .first();


        if (existingUser) {
            if (existingUser.Login === data.login) {
                throw new AuthError("Login jest już zajęty", 409);
            }

            throw new AuthError("Ten adres e-mail jest już zajęty", 409);
        }

        const hashedPassword = await bcrypt.hash(data.password, 12);

        const user = await db.orm.public.User.create({
            Login: data.login,
            Email: data.email,
            Password: hashedPassword
        });

        return {
            userId: user.ID
        };
    }

    async login(data: LoginDto) {
        const user = await db.orm.public.User
            .where({ Login: data.login })
            .first();

        if (!user) {
            throw new AuthError("Invalid login or password", 401);
        }

        const passwordMatch = await bcrypt.compare(
            data.password,
            user.Password
        );

        if (!passwordMatch) {
            throw new AuthError("Invalid login or password", 401);
        }

        const accessToken = generateAccessToken(user.ID);
        const refreshToken = generateRefreshToken(user.ID);

        const decoded = jwt.decode(refreshToken) as jwt.JwtPayload;

        if (!decoded.exp) {
            throw new Error("Refresh token expiration is missing");
        }

        await db.orm.public.RefreshToken.create({
            TokenHash: hashRefreshToken(refreshToken),
            UserID: user.ID,
            ExpiresAt: new Date(decoded.exp * 1000)
        });

        return {
            userId: user.ID,
            accessToken,
            refreshToken
        };
    }

        async refresh(refreshToken: string) {
            let payload;

            try {
                payload = verifyRefreshToken(refreshToken);
            } catch {
                throw new AuthError("Invalid refresh token", 401);
            }

            const tokenHash = hashRefreshToken(refreshToken);

            const storedToken = await db.orm.public.RefreshToken
                .where({ TokenHash: tokenHash })
                .first();

            if (
                !storedToken ||
                storedToken.RevokedAt ||
                new Date(storedToken.ExpiresAt).getTime() <= Date.now() ||
                storedToken.UserID !== payload.userId
            ) {
                throw new AuthError("Invalid refresh token", 401);
            }

            const user = await db.orm.public.User
                .where({ ID: payload.userId })
                .first();

            if (!user) {
                throw new AuthError("User not found", 401);
            }

            // Unieważnienie poprzedniego refresh tokena.
            await db.orm.public.RefreshToken
                .where({ ID: storedToken.ID })
                .update({
                    RevokedAt: new Date()
                });

            const accessToken = generateAccessToken(user.ID);
            const newRefreshToken = generateRefreshToken(user.ID);

            const decoded = jwt.decode(newRefreshToken) as jwt.JwtPayload;

            if (!decoded.exp) {
                throw new Error("Refresh token expiration is missing");
            }

            await db.orm.public.RefreshToken.create({
                TokenHash: hashRefreshToken(newRefreshToken),
                UserID: user.ID,
                ExpiresAt: new Date(decoded.exp * 1000)
            });

            return {
                accessToken,
                refreshToken: newRefreshToken
            };
        }

        async logout(refreshToken?: string) {
            if (!refreshToken) return;

            const tokenHash = hashRefreshToken(refreshToken);

            const storedToken = await db.orm.public.RefreshToken
                .where({ TokenHash: tokenHash })
                .first();

            if (storedToken && !storedToken.RevokedAt) {
                await db.orm.public.RefreshToken
                    .where({ ID: storedToken.ID })
                    .update({
                        RevokedAt: new Date()
                    });
            }
        }

        async me(userId: number) {
            const user = await db.orm.public.User
                .where({ ID: userId })
                .first();

            if (!user) {
                throw new AuthError("User not found", 404);
            }

            return {
                id: user.ID,
                login: user.Login,
                email: user.Email,
                weight: user.Weight,
                height: user.Height,
                age: user.Age,
                gender: user.Gender,
                createdAt: user.CreatedAt
            };
        }
    }

export class AuthError extends Error {
    constructor(
        message: string,
        public statusCode: number
    ) {
        super(message);
        this.name = "AuthError";
    }
}
