import { AuthUser } from "../../../modules/auth/auth.types";
import { UserRole as PrismaUserRole } from "@prisma/client";
import { Role } from "../../enums/user.enum";
import { Permission } from "../../enums/permission.enum";

type Raw = {
    id: string;
    name: string;
    email: string;
    password: string;
    role: PrismaUserRole;
    permissions?: Permission[];
    createdAt: Date;
    updatedAt: Date; 
}

export function AuthMapperPersistence (raw: Raw): AuthUser {
    return {
        id: raw.id,
        name: raw.name,
        email: raw.email,
        password: raw.password,
        role: raw.role as unknown as Role,
        permissions: raw.permissions as unknown as Permission[],
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt
    }
}

