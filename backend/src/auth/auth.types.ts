export interface AuthTokenPayload {
    userId: number;
}

export interface JwtPayload {
    userId: number;
}

declare global {
    namespace Express {
        interface Request {
            userId?: number;
        }
    }
}