
import {
    IsString,
    IsNotEmpty,
    MinLength,
    MaxLength,
    IsOptional,
    IsNumber,
    IsInt,
    IsEnum,
    Min,
    Max,
} from "class-validator";

export enum Gender {
    MALE = "male",
    FEMALE = "female",
    OTHER = "other",
}

export class UpdateProfileDto {
    @IsOptional()
    @IsString({ message: "Login musi być tekstem" })
    @IsNotEmpty({ message: "Login nie może być pusty" })
    @MinLength(3, { message: "Login musi mieć co najmniej 3 znaki" })
    @MaxLength(30, { message: "Login nie może przekraczać 30 znaków" })
    login?: string;

    @IsOptional()
    @IsNumber({}, { message: "Waga musi być liczbą" })
    @Min(1, { message: "Waga musi być większa od zera" })
    @Max(500, { message: "Waga jest zbyt duża" })
    weight?: number;

    @IsOptional()
    @IsInt({ message: "Wzrost musi być liczbą całkowitą" })
    @Min(50, { message: "Wzrost jest zbyt mały" })
    @Max(300, { message: "Wzrost jest zbyt duży" })
    height?: number;

    @IsOptional()
    @IsEnum(Gender, { message: "Nieprawidłowa wartość płci" })
    gender?: Gender;

    @IsOptional()
    @IsInt({ message: "Wiek musi być liczbą całkowitą" })
    @Min(13, { message: "Minimalny wiek to 13 lat" })
    @Max(120, { message: "Nieprawidłowy wiek" })
    age?: number;
}
