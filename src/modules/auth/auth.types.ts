import { Role } from "../../shared/enums/user.enum";

export interface AuthUser {
    id?: string;
    name: string;
    email: string,
    password: string;
    role?: Role
    createdAt?: Date;
    updatedAt?: Date;
}