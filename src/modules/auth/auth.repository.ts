import { AuthUser } from "./auth.types";

export interface IAuthRepository {
    RegisterUser(user: AuthUser): Promise<AuthUser>;
    FindByEmail(email: string): Promise<AuthUser>;
    // LoginUser(email: string, password: string): Promise<AuthUser>;
}