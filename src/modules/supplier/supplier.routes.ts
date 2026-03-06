import { Router } from "express";
import { SupplierController } from "./supplier.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";
import { checkPermission } from "../../shared/middleware/permission.middleware";
import { Role } from "../../shared/enums/user.enum";
import { Permission } from "../../shared/enums/permission.enum";

export const supplierRoutes = (controller: SupplierController) => {
    const router = Router();

    router.post('/', authMiddleware, requireRole(Role.ADMIN, Role.MANAGER), checkPermission(Permission.SUPPLIER_CREATE), controller.createSupplier);
    router.get('/', authMiddleware, controller.getSuppliers);
    router.get('/:id', authMiddleware, controller.getSupplier);
    router.put('/:id', authMiddleware, requireRole(Role.ADMIN, Role.MANAGER), checkPermission(Permission.SUPPLIER_UPDATE), controller.updateSupplier);
    router.delete('/:id', authMiddleware, requireRole(Role.ADMIN, Role.MANAGER), checkPermission(Permission.SUPPLIER_DELETE), controller.deleteSupplier);

    return router;
}