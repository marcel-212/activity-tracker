
import {
    IsString,
    IsNotEmpty,
    MinLength,
    MaxLength,
} from "class-validator";

export class RegisterDto {
    @IsString({ message: "Login musi być tekstem" })
    @IsNotEmpty({ message: "Login jest wymagany" })
    @MinLength(3, { message: "Login musi mieć co najmniej 3 znaki" })
    @MaxLength(30, { message: "Login nie może przekraczać 30 znaków" })
    login!: string;

    @IsString({ message: "Hasło musi być tekstem" })
    @IsNotEmpty({ message: "Hasło jest wymagane" })
    @MinLength(8, { message: "Hasło musi mieć co najmniej 8 znaków" })
    @MaxLength(72, { message: "Hasło nie może przekraczać 72 znaków" })
    password!: string;

    @IsString({ message: "Imię musi być tekstem" })
    @IsNotEmpty({ message: "Imię jest wymagane" })
    @MaxLength(50, { message: "Imię nie może przekraczać 50 znaków" })
    firstName!: string;

    @IsString({ message: "Nazwisko musi być tekstem" })
    @IsNotEmpty({ message: "Nazwisko jest wymagane" })
    @MaxLength(50, { message: "Nazwisko nie może przekraczać 50 znaków" })
    lastName!: string;
}