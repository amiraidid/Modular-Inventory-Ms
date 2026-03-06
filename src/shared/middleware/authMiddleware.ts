import { NextFunction, Request, Response } from "express";
import { Role } from "../enums/user.enum";
const jwt = require('jsonwebtoken')

declare global {
    namespace Express {
        interface Request {
            user?: {
                sub: string;
                email: string;
                role: Role;
            };
        }
    }
}


export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    const authHeader = (req.headers.authorization || (req.headers as any).Authorization) as string | undefined;
    // Support standard "Bearer <token>" format and raw token
    const token = typeof authHeader === 'string' ? authHeader.replace(/^Bearer\s+/i, '').trim() : undefined;

    try {
        if (!token) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        jwt.verify(token, process.env.JWT_SECRET, (err: any, decoded: any) => {
            if (err) {
                // Normalize JWT errors to a clean 401 response
                if (err.name === 'TokenExpiredError' || err.name === 'JsonWebTokenError') {
                    return res.status(401).json({ message: 'Unauthorized' });
                }
                return res.status(401).json({ message: 'Unauthorized' });
            }

            req.user = {
                sub: decoded.sub,
                email: decoded.email,
                role: decoded.role as Role,
            };

            next();
        });
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        res.status(500).json({ message });
    }
}