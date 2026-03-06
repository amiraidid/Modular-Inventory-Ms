import { Router } from "express"
import { WarehouseController } from "./warehouse.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";
import { checkPermission } from "../../shared/middleware/permission.middleware";
import { Role } from "../../shared/enums/user.enum";
import { Permission } from "../../shared/enums/permission.enum";

export const warehouseRoutes = (controller: WarehouseController) => {
    const router = Router();

    router.post('/create', authMiddleware, requireRole(Role.ADMIN), checkPermission(Permission.WAREHOUSE_CREATE), controller.createWarehouse);
    router.get('/:id', authMiddleware, controller.findWarehouse);
    router.get('', authMiddleware, controller.findAll);
    router.put('/update/:id', authMiddleware, requireRole(Role.ADMIN), checkPermission(Permission.WAREHOUSE_UPDATE), controller.updateWarehouse);
    router.delete('/:id', authMiddleware, requireRole(Role.ADMIN), checkPermission(Permission.WAREHOUSE_DELETE), controller.removeWarehouse);

    return router;
}