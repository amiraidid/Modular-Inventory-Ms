import { Router } from "express";
import { StockMovementsController } from "./stockMovement.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";
import { checkPermission } from "../../shared/middleware/permission.middleware";
import { Role } from "../../shared/enums/user.enum";
import { Permission } from "../../shared/enums/permission.enum";

export const stockMovementRoutes = (controller: StockMovementsController) => {
	const router = Router();

	router.post('/create', authMiddleware, requireRole(Role.ADMIN, Role.MANAGER), checkPermission(Permission.STOCK_MOVEMENT_CREATE), controller.createStock);
	router.get('/:id', authMiddleware, controller.findStock);
	router.get('', authMiddleware, controller.findAll);
	router.put('/update/:id', authMiddleware, requireRole(Role.ADMIN, Role.MANAGER), checkPermission(Permission.STOCK_MOVEMENT_UPDATE), controller.updateStock);
	router.delete('/:id', authMiddleware, requireRole(Role.ADMIN, Role.MANAGER), checkPermission(Permission.STOCK_MOVEMENT_DELETE), controller.removeStock);

	return router;
}