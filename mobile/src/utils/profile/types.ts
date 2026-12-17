export interface UserProfile {
    id: number;
    login: string;
    weight: number | null;
    height: number | null;
    gender: 'male' | 'female' | 'other' | null;
    age: number | null;
    createdAt: string;
    lastActivity: Activity | null;
}

export interface Activity {
    id: number;
    type: string;
    startTime: string;
    endTime: string;
    duration: number;
    distance: number;
    averageSpeed: number;
    calories: number;
    createdAt: string;
}

export interface UpdateProfileDto {
    login?: string;
    weight?: number;
    height?: number;
    gender?: 'male' | 'female' | 'other';
    age?: number;
}

export interface ChangePasswordDto {
    currentPassword: string;
    newPassword: string;
}

export interface ApiMessage {
    message: string;
}

export interface DeleteUserDto {
    login: string;
    password: string;
}