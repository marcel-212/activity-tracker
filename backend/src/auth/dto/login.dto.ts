import {
    IsString,
    IsNotEmpty,
    MinLength,
    MaxLength
} from "class-validator";

export class LoginDto {
    @IsString({ message: "Login must be a string" })
    @IsNotEmpty({ message: "Login is required" })
    login!: string;

    @IsString({ message: "Password must be a string" })
    @MinLength(8, { message: "Password must be at least 8 characters long" })
    @MaxLength(72, { message: "Password cannot exceed 72 characters" })
    @IsNotEmpty({ message: "Password is required" })
    password!: string;
}