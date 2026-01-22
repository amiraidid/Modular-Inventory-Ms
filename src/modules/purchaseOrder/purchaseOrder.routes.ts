import { Router } from "express";
import { PurchaseOrderController } from "./purchaseOrder.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";

export const purchaseOrderRoutes = (controller: PurchaseOrderController) => {
  const router = Router();

  router.post('/', authMiddleware, requireRole('MANAGER','ADMIN'), controller.createPO);
  router.post('/:id/receive', authMiddleware, requireRole('MANAGER','ADMIN'), controller.receivePO);
  router.get('/', authMiddleware, controller.getPOs);
  router.get('/:id', authMiddleware, controller.getPO);
  router.put('/:id', authMiddleware, requireRole('MANAGER','ADMIN'), controller.updatePO);
  router.delete('/:id', authMiddleware, requireRole('MANAGER','ADMIN'), controller.deletePO);

  return router;
}
