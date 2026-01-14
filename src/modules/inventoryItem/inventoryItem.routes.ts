import { Router } from "express";
import { InventoryItemController } from "./inventoryItem.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";

export const inventoryItemRoutes = (controller: InventoryItemController) => {
	const router = Router();

	router.post('/create', authMiddleware, requireRole('ADMIN','MANAGER'), controller.createInventory);
	router.get('/:id', authMiddleware, controller.findInventory);
	router.get('', authMiddleware, controller.findAll);
	router.put('/update/:id', authMiddleware, requireRole('ADMIN','MANAGER'), controller.updateInventory);
	router.delete('/:id', authMiddleware, requireRole('ADMIN','MANAGER'), controller.removeInventory);

	return router;
}