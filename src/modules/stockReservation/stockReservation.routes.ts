import { Router } from "express";
import { StockReservationController } from "./stockReservation.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";

export const stockReservationRoutes = (controller: StockReservationController) => {
	const router = Router();

	router.post('/create', authMiddleware, requireRole('CLERK','MANAGER','ADMIN'), controller.createReservation);
	router.get('/:id', authMiddleware, controller.findReservation);
	router.get('', authMiddleware, controller.findAll);
	router.put('/update/:id', authMiddleware, requireRole('MANAGER','ADMIN'), controller.updateReservation);
	router.delete('/:id', authMiddleware, requireRole('MANAGER','ADMIN'), controller.removeReservation);

	return router;
}
