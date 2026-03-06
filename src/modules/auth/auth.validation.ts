import z from "zod";
import { Permission } from "../../shared/enums/permission.enum";

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6)
});

export type loginSchemaDto = z.infer<typeof loginSchema>;

const registerSchema = z.object({
    name: z.string(),
    email: z.string().email(),
    password: z.string().min(6),
    role: z.enum(['ADMIN', 'MANAGER', 'CLERK']).optional()
});

export type registerSchemaDto = z.infer<typeof registerSchema >;

export const addPermissionsSchema = z.object({
    permissions: z.array(z.nativeEnum(Permission)),
});

export type addPermissionsSchemaDto = z.infer<typeof addPermissionsSchema>;