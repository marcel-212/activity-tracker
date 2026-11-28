
import {
    IsString,
    IsNotEmpty,
    MinLength,
    MaxLength,
} from "class-validator";

export class RegisterDto {
    @IsString({ message: "Login must be a string" })
    @IsNotEmpty({ message: "Login is required" })
    @MinLength(3, { message: "Login must be at least 3 characters long" })
    @MaxLength(30, { message: "Login cannot exceed 30 characters" })
    login!: string;

    @IsString({ message: "Password must be a string" })
    @IsNotEmpty({ message: 'Password is required'})
    @MinLength(8, { message: "Password must be at least 8 characters long" })
    @MaxLength(72, { message: "Password cannot exceed 72 characters" })
    password!: string;

    @IsString({ message: "First name must be a string" })
    @IsNotEmpty({ message: "First name is required" })
    @MaxLength(50, { message: "First name cannot exceed 50 characters" })
    firstName!: string;

    @IsString({ message: "Last name must be a string" })
    @IsNotEmpty({ message: "Last name is required" })
    @MaxLength(50, { message: "Last name cannot exceed 50 characters" })
    lastName!: string;
}
