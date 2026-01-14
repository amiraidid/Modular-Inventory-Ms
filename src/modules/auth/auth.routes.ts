import { Router } from "express";
import { AuthController } from "./auth.controller";
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { requireRole } from "../../shared/middleware/roleMiddleware";

export const authRoutes = (controller: AuthController) => {
    const router = Router();

    router.post("/register-user", authMiddleware, requireRole('ADMIN'), controller.createUser);
    router.post('/login-user', controller.loginUser);
    router.get("/find-user", authMiddleware, requireRole('ADMIN'), controller.findUserByEmail);

    return router;
}