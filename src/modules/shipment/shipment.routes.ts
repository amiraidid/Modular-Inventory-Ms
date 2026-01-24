import { Router } from "express";
import { ShipmentController } from "./shipment.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";

export const shipmentRoutes = (controller: ShipmentController) => {
  const router = Router();

  router.post("/create", authMiddleware, requireRole("CLERK", "MANAGER", "ADMIN"), controller.createShipment);
  router.get("/:id", authMiddleware, controller.findShipment);
  router.get("", authMiddleware, controller.findAll);
  router.put("/update/:id", authMiddleware, requireRole("MANAGER", "ADMIN"), controller.updateShipment);
  router.delete("/:id", authMiddleware, requireRole("MANAGER", "ADMIN"), controller.removeShipment);

  return router;
};
