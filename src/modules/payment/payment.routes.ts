import { Router } from "express";
import { PaymentController } from "./payment.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";

export const paymentRoutes = (controller: PaymentController) => {
  const router = Router();

  router.post("/create", authMiddleware, requireRole("CLERK", "MANAGER", "ADMIN"), controller.createPayment);
  router.get("/:id", authMiddleware, controller.findPayment);
  router.get("", authMiddleware, controller.findAll);
  router.put("/update/:id", authMiddleware, requireRole("MANAGER", "ADMIN"), controller.updatePayment);
  router.delete("/:id", authMiddleware, requireRole("MANAGER", "ADMIN"), controller.removePayment);

  return router;
};
