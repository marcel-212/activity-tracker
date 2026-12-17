
import {
    IsString,
    IsNotEmpty,
    MinLength,
    MaxLength,
    IsEmail,
} from "class-validator";

export class RegisterDto {
    @IsString({ message: "Login musi być tekstem" })
    @IsNotEmpty({ message: "Login jest wymagany" })
    @MinLength(3, { message: "Login musi mieć co najmniej 3 znaki" })
    @MaxLength(30, { message: "Login nie może przekraczać 30 znaków" })
    login!: string;

    @IsNotEmpty({ message: 'Email jest wymagany' })
    @IsEmail({}, {  message: 'Błędny format Email' })
    email!: string;

    @IsString({ message: "Hasło musi być tekstem" })
    @IsNotEmpty({ message: "Hasło jest wymagane" })
    @MinLength(8, { message: "Hasło musi mieć co najmniej 8 znaków" })
    @MaxLength(72, { message: "Hasło nie może przekraczać 72 znaków" })
    password!: string;
}