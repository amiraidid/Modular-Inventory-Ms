import { Router } from "express";
import { ProductController } from "./product.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";

export const productRoutes = (controller: ProductController) => {
    const router = Router()

    router.post('/create-product', authMiddleware, requireRole('ADMIN','MANAGER'), controller.create);
    router.get('/:id', authMiddleware, controller.findOne);
    router.put('/update/:id', authMiddleware, requireRole('ADMIN','MANAGER'), controller.updateProduct);
    router.delete('/:id', authMiddleware, requireRole('ADMIN','MANAGER'), controller.removeProduct);
    router.get('', authMiddleware, controller.findProducts);
    router.put('/assign-supplier', authMiddleware, requireRole('ADMIN','MANAGER'), controller.assignSupplier)

    return router;
}