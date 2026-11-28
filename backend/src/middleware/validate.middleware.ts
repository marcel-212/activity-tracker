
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
                message: "Validation failed",
                errors: errors.map(error => ({
                    property: error.property,
                    constraints: error.constraints
                }))
            });
            return;
        }

        req.body = dto;
        next();
    };
};
