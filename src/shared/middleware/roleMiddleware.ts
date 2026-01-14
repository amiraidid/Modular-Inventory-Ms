import { NextFunction, Request, Response } from "express";

type UserClaims = { id: string; role: "ADMIN"|"MANAGER"|"CLERK"; email: string };

export function requireRole(...roles: UserClaims["role"][]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user as UserClaims | undefined;
    if (!user) return res.status(401).json({ error: { code: "UNAUTHORIZED", message: "Login required" } });
    if (!roles.includes(user.role)) {
      return res.status(403).json({ error: { code: "FORBIDDEN", message: "Insufficient role" } });
    }
    next();
  };
}