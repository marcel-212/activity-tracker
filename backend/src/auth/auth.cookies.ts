import type { CookieOptions, Response } from "express";

const isProduction = process.env.NODE_ENV === "production";

const baseCookieOptions: CookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/"
};

export const setAuthCookies = (
    res: Response,
    accessToken: string,
    refreshToken: string
): void => {
    res.cookie("accessToken", accessToken, {
        ...baseCookieOptions,
        maxAge: 15 * 60 * 1000
    });

    res.cookie("refreshToken", refreshToken, {
        ...baseCookieOptions,
        maxAge: 7 * 24 * 60 * 60 * 1000
    });
};

export const clearAuthCookies = (res: Response): void => {
    res.clearCookie("accessToken", baseCookieOptions);
    res.clearCookie("refreshToken", baseCookieOptions);
};