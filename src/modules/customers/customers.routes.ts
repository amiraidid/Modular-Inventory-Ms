import { Router } from "express";
import { CustomerController } from "./customers.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";


export const customerRoutes = (controller: CustomerController) => {
    const router = Router();

    router.get('/:id', authMiddleware, controller.findCustomer);
    router.post('/create', authMiddleware, requireRole('ADMIN','MANAGER'), controller.createCustomer);
    router.get('', authMiddleware, controller.findAll);
    router.put('/update/:id', authMiddleware, requireRole('ADMIN','MANAGER'), controller.updateCustomer);
    router.delete('/:id', authMiddleware, requireRole('ADMIN','MANAGER'), controller.removeCustomer);

    return router;
}