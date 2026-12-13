import {
    IsString,
    IsNotEmpty,
    MinLength,
    MaxLength
} from "class-validator";

export class LoginDto {
    @IsString({ message: "Login musi być tekstem" })
    @IsNotEmpty({ message: "Login jest wymagany" })
    login!: string;

    @IsString({ message: "Hasło musi być tekstem" })
    @MinLength(8, { message: "Hasło musi mieć co najmniej 8 znaków" })
    @MaxLength(72, { message: "Hasło nie może przekraczać 72 znaków" })
    @IsNotEmpty({ message: "Hasło jest wymagane" })
    password!: string;
}