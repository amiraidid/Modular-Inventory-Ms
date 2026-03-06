import { Permission } from "../../shared/enums/permission.enum";
import { Role } from "../../shared/enums/user.enum";

export interface AuthUser {
    id?: string;
    name: string;
    email: string,
    password: string;
    role?: Role;
    permissions?: Permission[];
    createdAt?: Date;
    updatedAt?: Date;
}