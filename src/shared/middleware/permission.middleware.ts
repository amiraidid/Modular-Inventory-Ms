import { NextFunction, Request, Response, } from "express"
import { Role } from "../enums/user.enum";
import { Permission } from "../enums/permission.enum";
import { prisma } from "../database/prisma";


export const checkPermission = (...requiredPermissions: Permission[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const current = req.user;
            if (!current) return res.status(401).json({ message: 'Unauthorized' });

            const user = await prisma.user.findUnique({
                where: { id: current.sub }
            });

            if (!user) return res.status(404).json({ message: 'User not found' });

            if (user.role === Role.ADMIN) {
                return next();
            }

            const permissions = user.permissions || [];
            const hasAll = requiredPermissions.every((p) => permissions.includes(p));
            if (!hasAll) {
                return res.status(403).json({ message: 'Forbidden resource' });
            }
            next();
        } catch (err) {
            if (err instanceof Error) {
                res.status(500).json({ error: err.message });
            } else {
                res.status(500).json({ error: 'Internal server error' });
            }
        }

    }
}