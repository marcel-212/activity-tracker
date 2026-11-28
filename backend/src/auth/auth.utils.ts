import jwt, { type SignOptions } from "jsonwebtoken";
import crypto from "node:crypto";
import { JwtPayload } from "./auth.types.js";

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET!;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET!;

export const generateAccessToken = (userId: number): string => {
    return jwt.sign(
        { userId },
        ACCESS_SECRET,
        {
            expiresIn: (process.env.JWT_ACCESS_EXPIRES_IN || "15m") as SignOptions["expiresIn"]
        }
    );
};

export const generateRefreshToken = (userId: number): string => {
    return jwt.sign(
        { userId },
        REFRESH_SECRET,
        {
            expiresIn: (process.env.JWT_REFRESH_EXPIRES_IN || "7d") as SignOptions["expiresIn"]
        }
    );
};

export const verifyAccessToken = (token: string): JwtPayload => {
    return jwt.verify(token, ACCESS_SECRET) as JwtPayload;
};

export const verifyRefreshToken = (token: string): JwtPayload => {
    return jwt.verify(token, REFRESH_SECRET) as JwtPayload;
};

export const hashRefreshToken = (token: string): string => {
    return crypto.createHash("sha256").update(token).digest("hex");
};