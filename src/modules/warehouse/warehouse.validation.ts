import z, { string } from "zod";

const warehouseSchema = z.object({
    name: string().min(3),
    code: string(),
    location: string().optional(),
});

export type createWarehouseDto = z.infer<typeof warehouseSchema>;

const updateWarehouse = z.object({
    name: string().min(3).optional(),
    code: string().optional(),
    location: string().optional(),
});

export type updateWarehouseDto = z.infer<typeof updateWarehouse>;