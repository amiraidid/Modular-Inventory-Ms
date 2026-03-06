import { Router } from "express";
import { PaymentController } from "./payment.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";
import { checkPermission } from "../../shared/middleware/permission.middleware";
import { Role } from "../../shared/enums/user.enum";
import { Permission } from "../../shared/enums/permission.enum";

export const paymentRoutes = (controller: PaymentController) => {
  const router = Router();

  router.post("/create", authMiddleware, requireRole(Role.CLERK, Role.MANAGER, Role.ADMIN), checkPermission(Permission.PAYMENT_CREATE), controller.createPayment);
  router.get("/:id", authMiddleware, controller.findPayment);
  router.get("", authMiddleware, controller.findAll);
  router.put("/update/:id", authMiddleware, requireRole(Role.MANAGER, Role.ADMIN), checkPermission(Permission.PAYMENT_UPDATE), controller.updatePayment);
  router.delete("/:id", authMiddleware, requireRole(Role.MANAGER, Role.ADMIN), checkPermission(Permission.PAYMENT_DELETE), controller.removePayment);

  return router;
};
