import { AuthUser } from "./auth.types";

export interface IAuthRepository {
    RegisterUser(user: AuthUser): Promise<AuthUser>;
    FindByEmail(email: string): Promise<AuthUser>;
    FindById(userId: string): Promise<AuthUser>;
    Fetch(page?: number, limit?: number): Promise<AuthUser[]>;
}

export const IAUTH_USER = Symbol("IAUTH_USER");