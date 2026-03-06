import { Router } from "express";
import { CategoryController } from "./category.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";
import { Role } from "../../shared/enums/user.enum";

export const categoryRoutes = (controller: CategoryController) => {
	const router = Router();

	router.post('/create', authMiddleware, requireRole(Role.ADMIN, Role.MANAGER), controller.createCategory);
	router.get('/:id', authMiddleware, controller.findCategory);
	router.get('', authMiddleware, controller.findAll);
	router.put('/update/:id', authMiddleware, requireRole(Role.ADMIN, Role.MANAGER), controller.updateCategory);
	router.delete('/:id', authMiddleware, requireRole(Role.ADMIN, Role.MANAGER), controller.removeCategory);

	return router;
}