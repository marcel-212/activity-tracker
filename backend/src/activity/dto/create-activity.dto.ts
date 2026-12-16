import {
    IsDateString,
    IsEnum,
    IsInt,
    IsNumber,
    IsPositive,
    Min,
} from 'class-validator';

export enum ActivityType {
    RUNNING = 'running',
    WALKING = 'walking',
    CYCLING = 'cycling',
    SWIMMING = 'swimming',
}

export class CreateActivityDto {
    @IsEnum(ActivityType, {
        message: 'Nieprawidłowy rodzaj aktywności.',
    })
    type!: ActivityType;

    @IsDateString({}, {
        message: 'Data rozpoczęcia musi być prawidłową datą.',
    })
    startTime!: string;

    @IsDateString({}, {
        message: 'Data zakończenia musi być prawidłową datą.',
    })
    endTime!: string;

    @IsInt({ message: 'Czas trwania musi być liczbą całkowitą.' })
    @IsPositive({ message: 'Czas trwania musi być większy od zera.' })
    duration!: number;

    @IsNumber({}, { message: 'Dystans musi być liczbą.' })
    @Min(0, { message: 'Dystans nie może być ujemny.' })
    distance!: number;

    @IsNumber({}, { message: 'Średnia prędkość musi być liczbą.' })
    @Min(0, { message: 'Średnia prędkość nie może być ujemna.' })
    averageSpeed!: number;

    @IsInt({ message: 'Liczba kalorii musi być liczbą całkowitą.' })
    @Min(0, { message: 'Liczba kalorii nie może być ujemna.' })
    calories!: number;
}