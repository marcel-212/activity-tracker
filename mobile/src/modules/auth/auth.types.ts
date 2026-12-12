export interface User {
    id: number;
    login: string;
    firstName: string;
    lastName: string;
    createdAt: string;
}

export interface LoginDto {
    login: string;
    password: string;
}

export interface RegisterDto {
    login: string;
    password: string;
    firstName: string;
    lastName: string;
}

export interface AuthResponse {
    message: string;
    user: User;
    accessToken: string;
    refreshToken: string;
}

export interface RefreshResponse {
    accessToken: string;
    refreshToken: string;
}