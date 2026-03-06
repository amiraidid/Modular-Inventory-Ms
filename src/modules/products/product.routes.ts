import { Router } from "express";
import { ProductController } from "./product.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";
import { checkPermission } from "../../shared/middleware/permission.middleware";
import { Role } from "../../shared/enums/user.enum";
import { Permission } from "../../shared/enums/permission.enum";

export const productRoutes = (controller: ProductController) => {
    const router = Router()

    router.post('/create-product', authMiddleware, requireRole(Role.ADMIN, Role.MANAGER), checkPermission(Permission.PRODUCT_CREATE), controller.create);
    router.get('/:id', authMiddleware, controller.findOne);
    router.put('/update/:id', authMiddleware, requireRole(Role.ADMIN, Role.MANAGER), checkPermission(Permission.PRODUCT_UPDATE), controller.updateProduct);
    router.delete('/:id', authMiddleware, requireRole(Role.ADMIN, Role.MANAGER), checkPermission(Permission.PRODUCT_DELETE), controller.removeProduct);
    router.get('', authMiddleware, controller.findProducts);
    router.put('/assign-supplier', authMiddleware, requireRole(Role.ADMIN, Role.MANAGER), checkPermission(Permission.PRODUCT_ASSIGN), controller.assignSupplier)

    return router;
}