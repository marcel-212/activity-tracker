import db from "../config/db.js";
import { ChangePasswordDto } from "./dto/change-password.dto.js";
import { DeleteUserDto } from "./dto/delete-user.dto.js";
import { UpdateProfileDto } from "./dto/update-profile-dto.js";
import bcrypt from "bcrypt";

export class ProfileService {
    async getProfile(userId: number) {
        const user = await db.orm.public.User
            .where({ ID: userId })
            .first();

        if(!user) {
            throw new Error('Nie znaleziono użytkownika');
        }

        const lastActivity = await db.orm.public.Activity
            .where({ UserId: userId })
            .orderBy((x) => x.CreatedAt.desc())
            .first();

        return {
            id: user.ID,
            login: user.Login,
            email: user.Email,
            weight: user.Weight,
            height: user.Height,
            gender: user.Gender,
            age: user.Age,
            createdAt: user.CreatedAt,
            lastActivity: lastActivity ?? null
        };
    }

    async updateProfile(userId: number, data: UpdateProfileDto) {
        const user = await db.orm.public.User
            .where({ ID: userId })
            .first();

        if(!user) {
            throw new Error('Nie znaleziono użytkownika');
        }

        if (data.login !== undefined && data.login !== user.Login) {
            const existingUser = await db.orm.public.User
                .where({ Login: data.login })
                .first();

            if (existingUser) {
                throw new Error("Ten login jest już zajęty.");
            }
        }

        await db.orm.public.User
            .where({ ID: userId })
            .update({
                ...(data.login !== undefined && { Login: data.login }),
                ...(data.weight !== undefined && { Weight: data.weight }),
                ...(data.height !== undefined && { Height: data.height }),
                ...(data.gender !== undefined && { Gender: data.gender }),
                ...(data.age !== undefined && { Age: data.age }),
                UpdatedAt: new Date()
            });
    }

    async changePassword(userId: number, data: ChangePasswordDto): Promise<void> {
        const user = await db.orm.public.User
            .where({ ID: userId })
            .first();

        if(!user){
            throw new Error("Nie znaleziono użytkownika");
        }

        const isPasswordValid = await bcrypt.compare(
            data.currentPassword,
            user.Password
        )

        if(!isPasswordValid){
            throw new Error('Obecne hasło jest nieprawidłowe');
        }

        const hashedPassword = await bcrypt.hash(data.newPassword, 12);

        await db.orm.public.User
            .where({ ID: userId })
            .update({
                Password: hashedPassword,
                UpdatedAt: new Date()
            });
    }

    async deleteUser(userId: number, data: DeleteUserDto): Promise<void> {
        const user = await db.orm.public.User
            .where({ ID: userId })
            .first();

        if(!user){
            throw new Error("Nie znaleziono użytkownika");
        }

        if (user.Login !== data.login) {
            throw new Error("Podany login jest nieprawidłowy.");
        }

        const isPasswordValid = await bcrypt.compare(
            data.password,
            user.Password
        );

        if (!isPasswordValid) {
            throw new Error("Podane hasło jest nieprawidłowe.");
        }

        await db.orm.public.User
            .where({ ID: userId })
            .delete();
    }
}