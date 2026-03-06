import { NextFunction, Request, Response } from "express";
import { Role } from "../enums/user.enum";

type UserClaims = { sub: string; role: Role; email: string };

export function requireRole(...roles: Role[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user as UserClaims | undefined;
    if (!user) return res.status(401).json({ error: { code: "UNAUTHORIZED", message: "Login required" } });
    if (!roles.includes(user.role)) {
      return res.status(403).json({ error: { code: "FORBIDDEN", message: "Insufficient role" } });
    }
    next();
  };
}