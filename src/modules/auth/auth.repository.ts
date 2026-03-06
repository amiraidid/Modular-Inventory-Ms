import { AuthUser } from "./auth.types";
import { Permission } from "../../shared/enums/permission.enum";

export interface IAuthRepository {
    RegisterUser(user: AuthUser): Promise<AuthUser>;
    FindByEmail(email: string): Promise<AuthUser>;
    FindById(userId: string): Promise<AuthUser>;
    Fetch(page?: number, limit?: number): Promise<AuthUser[]>;
    AddPermissions(permissions: Permission[], userId: string): Promise<{ message: string }>
    RemovePermission(permission: Permission, userId: string): Promise<{ message: string }>
}

export const IAUTH_USER = Symbol("IAUTH_USER");