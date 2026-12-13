
import type { Request, Response, NextFunction } from "express";
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";

export const validateDto = (DtoClass: new () => object) => {
    return async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {
        const dto = plainToInstance(DtoClass, req.body);

        const errors = await validate(dto, {
            whitelist: true,
            forbidNonWhitelisted: true
        });

        if (errors.length > 0) {
            res.status(400).json({
                message: "Błąd walidacji",
                errors: errors.flatMap(error =>
                    Object.values(error.constraints ?? {})
                )
            });
            return;
        }

        req.body = dto;
        next();
    };
};
