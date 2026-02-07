import { IAuthRepository } from "../../../modules/auth/auth.repository";
import { AuthUser } from "../../../modules/auth/auth.types";
import { ConflictError, NotFoundError } from "../../errors";
import { AuthMapperPersistence } from "../mappers/auth.mapper";
import { prisma } from "../prisma";
import { UserRole as PrismaUserRole } from "@prisma/client";

export class AuthRepositoryPrisma implements IAuthRepository {
    async RegisterUser(user: AuthUser): Promise<AuthUser> {
        const u = await prisma.user.findUnique({
            where: { email: user.email },
        });

        if (u) {
            throw new ConflictError(`A User with this email: ${user.email}`);
        }

        const new_user = await prisma.user.create({
            data: {
                name: user.name,
                email: user.email,
                password: user.password,
                ...(user.role ? { role: user.role as unknown as PrismaUserRole } : {}),
            }
        });

        if (!new_user) {
            throw new NotFoundError(`Failed to created a new User`);
        }

        return AuthMapperPersistence(new_user);
    }


    async FindByEmail(email: string): Promise<AuthUser> {
        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            throw new Error(`Not Found any user with this ${email}`);
        }
        return AuthMapperPersistence(user);
    }

    async FindById(userId: string): Promise<AuthUser> {
        const user = await prisma.user.findUnique({
            where: { id: userId },
        });

        if (!user) {
            throw new Error(`Not Found any user with this ${userId}`);
        }
        return AuthMapperPersistence(user);
    }

    async Fetch(page?: number, limit?: number): Promise<AuthUser[]> {
        const take = Math.max(1, limit ?? 10);
        const skip = Math.max(0, (Math.max(1, page ?? 1) - 1) * take);

        const users = await prisma.user.findMany({
            skip,
            take,
        });



        return users.map(user => AuthMapperPersistence(user));
    }
}