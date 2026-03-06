import { IAuthRepository } from "../../../modules/auth/auth.repository";
import { AuthUser } from "../../../modules/auth/auth.types";
import { ROLE_DEFAULT_PERMISSIONS } from "../../config/role-permissions";
import { Permission } from "../../enums/permission.enum";
import { Role } from "../../enums/user.enum";
import { ConflictError, NotFoundError } from "../../errors";
import { AuthMapperPersistence } from "../mappers/auth.mapper";
import { prisma } from "../prisma";
import { UserRole as PrismaUserRole } from "@prisma/client";

export class AuthRepositoryPrisma implements IAuthRepository {
    async RegisterUser(user: AuthUser): Promise<AuthUser> {

        const appRole: Role = (user.role as Role) ?? Role.CLERK;
        const defaultPermissions = ROLE_DEFAULT_PERMISSIONS[appRole] ?? [];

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
                // ...(user.role ? { role: user.role as unknown as PrismaUserRole } : {}),
                role: appRole as unknown as PrismaUserRole,
                permissions: defaultPermissions,
            }
        });

        if (!new_user) {
            throw new NotFoundError(`Failed to created a new User`);
        }

        return AuthMapperPersistence({
            ...new_user,
            permissions: new_user.permissions.map(p => p as Permission)
        });
    }


    async FindByEmail(email: string): Promise<AuthUser> {
        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            throw new Error(`Not Found any user with this ${email}`);
        }
        return AuthMapperPersistence({
            ...user,
            permissions: user.permissions.map(p => p as Permission)
        });
    }

    async FindById(userId: string): Promise<AuthUser> {
        const user = await prisma.user.findUnique({
            where: { id: userId },
        });

        if (!user) {
            throw new Error(`Not Found any user with this ${userId}`);
        }
        return AuthMapperPersistence({
            ...user,
            permissions: user.permissions.map(p => p as Permission)
        });
    }

    async Fetch(page?: number, limit?: number): Promise<AuthUser[]> {
        const take = Math.max(1, limit ?? 10);
        const skip = Math.max(0, (Math.max(1, page ?? 1) - 1) * take);

        const users = await prisma.user.findMany({
            skip,
            take,
        });



        return users.map(user =>
            AuthMapperPersistence({
                ...user,
                permissions: user.permissions.map(p => p as Permission)
            })
        );
    }

    async AddPermissions(permissions: Permission[], userId: string): Promise<{ message: string; }> {
        const user = await prisma.user.findUnique({ where: { id: userId } });
        if(!user) throw new Error(`Not Found any user with this ID: ${userId}`);

        // update the user's permission to include the adding permissions
        const updat = await prisma.user.update({
            where: { id: user.id },
            data: {
                permissions: [...permissions]
            }
        });

        if (!updat) {
            throw new Error('Failed to add Permissions to this user')
        }

        return { message: `You have successfully add permissions to this user ${user.name}` };
    }

    async RemovePermission(permission: Permission, userId: string): Promise<{ message: string; }> {
        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (!user) throw new Error(`Not Found any user with this ID: ${userId}`);

        const p = user.permissions ?? [];
        if (p.length === 0) throw new NotFoundError(`This User: ${user.name} doesn't have any permissions assigned to him/her`);
        if (!p.includes(permission)) throw new NotFoundError(`Permission ${permission} not assigned to user ${user.name}`);

        const updatedPermissions = p.filter(perm => perm !== permission);

        await prisma.user.update({
            where: { id: user.id },
            data: { permissions: updatedPermissions }
        });

        return { message: 'Successfully deleted' };
    }
}