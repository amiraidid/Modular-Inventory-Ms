import { Router } from "express";
import { AuthController } from "./auth.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";
import { Role } from "../../shared/enums/user.enum";

export const authRoutes = (controller: AuthController) => {
    const router = Router();

    router.post("/register-user", authMiddleware, requireRole(Role.ADMIN), controller.createUser);
    router.post('/login-user', controller.loginUser);
    router.get("/find-user", authMiddleware, requireRole(Role.ADMIN), controller.findUserByEmail);
    router.get("/", authMiddleware, requireRole(Role.ADMIN), controller.fetch);
    router.get("/:id", authMiddleware, requireRole(Role.ADMIN), controller.findById);
    router.put('/add-permissions/:id', authMiddleware, requireRole(Role.ADMIN), controller.addPermissions)
    router.put('/remove-permissions/:id', authMiddleware, requireRole(Role.ADMIN), controller.removePermissions)

    return router;
}