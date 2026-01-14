import { Router } from "express"
import { WarehouseController } from "./warehouse.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";

export const warehouseRoutes = (controller: WarehouseController) => {
    const router = Router();

    router.post('/create', authMiddleware, requireRole('ADMIN'), controller.createWarehouse);
    router.get('/:id', authMiddleware, controller.findWarehouse);
    router.get('', authMiddleware, controller.findAll);
    router.put('/update/:id', authMiddleware, requireRole('ADMIN'), controller.updateWarehouse);
    router.delete('/:id', authMiddleware, requireRole('ADMIN'), controller.removeWarehouse);

    return router;
}