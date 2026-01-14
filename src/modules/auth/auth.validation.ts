import z from "zod";

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6)
});

export type loginSchemaDto = z.infer<typeof loginSchema>;

const registerSchema = z.object({
    name: z.string(),
    email: z.string().email(),
    password: z.string().min(6)
})

export type registerSchemaDto = z.infer<typeof registerSchema >;