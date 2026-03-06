import { Router } from "express";
import { InventoryOrderController } from "./inventoryOrder.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";
import { checkPermission } from "../../shared/middleware/permission.middleware";
import { Role } from "../../shared/enums/user.enum";
import { Permission } from "../../shared/enums/permission.enum";

export const inventoryOrderRoutes = (controller: InventoryOrderController) => {
	const router = Router();

	router.post('/create', authMiddleware, requireRole(Role.CLERK, Role.MANAGER, Role.ADMIN), checkPermission(Permission.INVENTORY_ORDER_CREATE), controller.createOrder);
	router.get('/:id', authMiddleware, controller.findOrder);
	router.get('', authMiddleware, controller.findAll);
	router.put('/update/:id', authMiddleware, requireRole(Role.MANAGER, Role.ADMIN, Role.CLERK), checkPermission(Permission.INVENTORY_ORDER_UPDATE), controller.updateOrder);
	router.delete('/:id', authMiddleware, requireRole(Role.MANAGER, Role.ADMIN), checkPermission(Permission.INVENTORY_ORDER_DELETE), controller.removeOrder);

	return router;
}
