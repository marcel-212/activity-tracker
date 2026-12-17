import {
    IsString,
    IsNotEmpty,
    MinLength,
    MaxLength,
} from "class-validator";

export class DeleteUserDto {
    @IsString({ message: "Login musi być tekstem" })
    @IsNotEmpty({ message: "Login jest wymagany" })
    @MinLength(3, { message: "Login musi mieć co najmniej 3 znaki" })
    @MaxLength(30, { message: "Login nie może przekraczać 30 znaków" })
    login!: string;

    @IsString({ message: "Hasło musi być tekstem" })
    @IsNotEmpty({ message: "Hasło jest wymagane" })
    @MaxLength(72, { message: "Hasło nie może przekraczać 72 znaków" })
    password!: string;
}