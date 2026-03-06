import { Router } from "express";
import { StockReservationController } from "./stockReservation.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";
import { checkPermission } from "../../shared/middleware/permission.middleware";
import { Role } from "../../shared/enums/user.enum";
import { Permission } from "../../shared/enums/permission.enum";

export const stockReservationRoutes = (controller: StockReservationController) => {
	const router = Router();

	router.post('/create', authMiddleware, requireRole(Role.CLERK, Role.MANAGER, Role.ADMIN), checkPermission(Permission.STOCK_RESERVATION_CREATE), controller.createReservation);
	router.get('/:id', authMiddleware, controller.findReservation);
	router.get('', authMiddleware, controller.findAll);
	router.put('/update/:id', authMiddleware, requireRole(Role.MANAGER, Role.ADMIN), checkPermission(Permission.STOCK_RESERVATION_UPDATE), controller.updateReservation);
	router.delete('/:id', authMiddleware, requireRole(Role.MANAGER, Role.ADMIN), checkPermission(Permission.STOCK_RESERVATION_DELETE), controller.removeReservation);

	return router;
}
