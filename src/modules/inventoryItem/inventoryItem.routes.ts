import { Router } from "express";
import { InventoryItemController } from "./inventoryItem.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";
import { checkPermission } from "../../shared/middleware/permission.middleware";
import { Role } from "../../shared/enums/user.enum";
import { Permission } from "../../shared/enums/permission.enum";

export const inventoryItemRoutes = (controller: InventoryItemController) => {
	const router = Router();

	router.post('/create', authMiddleware, requireRole(Role.ADMIN, Role.MANAGER), checkPermission(Permission.INVENTORY_ITEM_CREATE), controller.createInventory);
	router.get('/:id', authMiddleware, controller.findInventory);
	router.get('', authMiddleware, controller.findAll);
	router.put('/update/:id', authMiddleware, requireRole(Role.ADMIN, Role.MANAGER), checkPermission(Permission.INVENTORY_ITEM_UPDATE), controller.updateInventory);
	router.delete('/:id', authMiddleware, requireRole(Role.ADMIN, Role.MANAGER), checkPermission(Permission.INVENTORY_ITEM_DELETE), controller.removeInventory);

	return router;
}