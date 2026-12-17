export interface User {
    id: number;
    login: string;
    height: number,
    weight: number,
    age: number,
    gender:  'male' | 'female' | 'other';
    createdAt: string;
}

export interface LoginDto {
    login: string;
    password: string;
}

export interface RegisterDto {
    login: string;
    email: string;
    password: string;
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