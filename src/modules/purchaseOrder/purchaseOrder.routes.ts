import { Router } from "express";
import { PurchaseOrderController } from "./purchaseOrder.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";
import { checkPermission } from "../../shared/middleware/permission.middleware";
import { Role } from "../../shared/enums/user.enum";
import { Permission } from "../../shared/enums/permission.enum";

export const purchaseOrderRoutes = (controller: PurchaseOrderController) => {
  const router = Router();

  router.post('/', authMiddleware, requireRole(Role.MANAGER, Role.ADMIN), checkPermission(Permission.PURCHASE_ORDER_CREATE), controller.createPO);
  router.post('/:id/receive', authMiddleware, requireRole(Role.MANAGER, Role.ADMIN), checkPermission(Permission.PURCHASE_ORDER_RECEIVE), controller.receivePO);
  router.get('/', authMiddleware, controller.getPOs);
  router.get('/:id', authMiddleware, controller.getPO);
  router.put('/:id', authMiddleware, requireRole(Role.MANAGER, Role.ADMIN), checkPermission(Permission.PURCHASE_ORDER_UPDATE), controller.updatePO);
  router.delete('/:id', authMiddleware, requireRole(Role.MANAGER, Role.ADMIN), checkPermission(Permission.PURCHASE_ORDER_DELETE), controller.deletePO);

  return router;
}
