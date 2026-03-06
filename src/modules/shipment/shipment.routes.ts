import { Router } from "express";
import { ShipmentController } from "./shipment.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";
import { Role } from "../../shared/enums/user.enum";

export const shipmentRoutes = (controller: ShipmentController) => {
  const router = Router();

  router.post("/create", authMiddleware, requireRole(Role.CLERK, Role.MANAGER, Role.ADMIN), controller.createShipment);
  router.get("/:id", authMiddleware, controller.findShipment);
  router.get("", authMiddleware, controller.findAll);
  router.put("/update/:id", authMiddleware, requireRole(Role.MANAGER, Role.ADMIN), controller.updateShipment);
  router.delete("/:id", authMiddleware, requireRole(Role.MANAGER, Role.ADMIN), controller.removeShipment);

  return router;
};
