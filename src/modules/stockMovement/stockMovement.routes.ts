import { Router } from "express";
import { StockMovementsController } from "./stockMovement.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";

export const stockMovementRoutes = (controller: StockMovementsController) => {
	const router = Router();

	router.post('/create', authMiddleware, requireRole('ADMIN','MANAGER'), controller.createStock);
	router.get('/:id', authMiddleware, controller.findStock);
	router.get('', authMiddleware, controller.findAll);
	router.put('/update/:id', authMiddleware, requireRole('ADMIN','MANAGER'), controller.updateStock);
	router.delete('/:id', authMiddleware, requireRole('ADMIN','MANAGER'), controller.removeStock);

	return router;
}