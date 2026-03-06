import { Router } from "express";
import { CustomerController } from "./customers.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";
import { Role } from "../../shared/enums/user.enum";


export const customerRoutes = (controller: CustomerController) => {
    const router = Router();

    router.get('/:id', authMiddleware, controller.findCustomer);
    router.post('/create', authMiddleware, requireRole(Role.ADMIN, Role.MANAGER), controller.createCustomer);
    router.get('', authMiddleware, controller.findAll);
    router.put('/update/:id', authMiddleware, requireRole(Role.ADMIN, Role.MANAGER), controller.updateCustomer);
    router.delete('/:id', authMiddleware, requireRole(Role.ADMIN, Role.MANAGER), controller.removeCustomer);

    return router;
}