import z, { string } from "zod";

const customerSchema = z.object({
    name: string().min(3),
    email: string(),
    phone: string(),
})

export type customerSchemaDto = z.infer<typeof customerSchema>;


const updateCustomer = z.object({
    name: string().min(3),
    email: string(),
    phone: string(),
})

export type updateCustomerSchemaDto = z.infer<typeof updateCustomer>;