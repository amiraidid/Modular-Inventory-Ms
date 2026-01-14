import { AuthUser } from "../../../modules/auth/auth.types";
import { Role } from "../../enums/user.enum";
import { UserRole as PrismaUserRole } from "@prisma/client";

type Raw = {
    id: string;
    name: string;
    email: string;
    password: string;
    role: PrismaUserRole;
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
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt
    }
}

