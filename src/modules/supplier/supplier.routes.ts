import { Router } from "express";
import { SupplierController } from "./supplier.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";

export const supplierRoutes = (controller: SupplierController) => {
    const router = Router();

    router.post('/', authMiddleware, requireRole('ADMIN', 'MANAGER'), controller.createSupplier);
    router.get('/', authMiddleware, controller.getSuppliers);
    router.get('/:id', authMiddleware, controller.getSupplier);
    router.put('/:id', authMiddleware, requireRole('ADMIN', 'MANAGER'), controller.updateSupplier);
    router.delete('/:id', authMiddleware, requireRole('ADMIN', 'MANAGER'), controller.deleteSupplier);

    return router;
}