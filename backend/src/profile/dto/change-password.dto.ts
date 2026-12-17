import {
    IsString,
    IsNotEmpty,
    MinLength,
    MaxLength,
} from "class-validator";

export class ChangePasswordDto {
    @IsString({ message: "Obecne hasło musi być tekstem" })
    @IsNotEmpty({ message: "Obecne hasło jest wymagane" })
    currentPassword!: string;

    @IsString({ message: "Nowe hasło musi być tekstem" })
    @IsNotEmpty({ message: "Nowe hasło jest wymagane" })
    @MinLength(8, { message: "Nowe hasło musi mieć co najmniej 8 znaków" })
    @MaxLength(72, { message: "Nowe hasło nie może przekraczać 72 znaków" })
    newPassword!: string;
}