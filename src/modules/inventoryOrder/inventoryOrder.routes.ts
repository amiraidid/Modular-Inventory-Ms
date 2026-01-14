import { Router } from "express";
import { InventoryOrderController } from "./inventoryOrder.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";

export const inventoryOrderRoutes = (controller: InventoryOrderController) => {
	const router = Router();

	router.post('/create', authMiddleware, requireRole('CLERK','MANAGER','ADMIN'), controller.createOrder);
	router.get('/:id', authMiddleware, controller.findOrder);
	router.get('', authMiddleware, controller.findAll);
	router.put('/update/:id', authMiddleware, requireRole('MANAGER','ADMIN'), controller.updateOrder);
	router.delete('/:id', authMiddleware, requireRole('MANAGER','ADMIN'), controller.removeOrder);

	return router;
}
