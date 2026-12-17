import { Request, Response } from "express";
import { ProfileService } from "./profile.service.js";
import { handleError } from "../config/handle-error.js";
import { UpdateProfileDto } from "./dto/update-profile-dto.js";
import { ChangePasswordDto } from "./dto/change-password.dto.js";
import { DeleteUserDto } from "./dto/delete-user.dto.js";

const profileService = new ProfileService();

export class ProfileController { 
    async getProfile(req: Request, res: Response): Promise<void> {
        try{
            const profile = await profileService.getProfile(req.userId!);

            res.status(200).json({ profile });
        } catch (error) {
            handleError(error, res, "Wystąpił błąd podczas pobierania profilu");
        }
    }

    async updateProfile(req: Request<{}, {}, UpdateProfileDto>, res: Response): Promise<void> {
        try {
            await profileService.updateProfile(req.userId!, req.body);

            res.status(200).json({
                message: 'Profil został zaktualizowany'
            });
        } catch (error) {
            handleError(error, res, 'Wystąpił błąd podczas aktualizacji profilu');
        }
    }

    async changePassword(req: Request<{}, {}, ChangePasswordDto>, res: Response): Promise<void> {
        try{
            await profileService.changePassword(req.userId!, req.body);

            res.status(200).json({
                message: 'Hasło nie zostało zmienione'
            });
        } catch (error) {
            handleError(error, res, 'Wystąpił błąd podczas zminay hasła');
        }
    }

    async deleteUser(req: Request<{}, {}, DeleteUserDto>, res: Response): Promise<void> {
        try{
            await profileService.deleteUser(req.userId!, req.body);

            res.status(200).json({
                message: 'Konto zostało usunięte'
            });
        } catch (error) {
            handleError(error, res, 'Wystąpił błąd podczas usuwania konta');
        }
    }
}