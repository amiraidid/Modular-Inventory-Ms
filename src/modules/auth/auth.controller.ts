import { Request, Response } from "express";
import { AuthService } from "./auth.service";
import { addPermissionsSchema } from "./auth.validation";
import { BadRequestError, UnauthorizedError } from "../../shared/errors";

export class AuthController {
    constructor(private readonly authService: AuthService) { }

    findUserByEmail = async (req: Request, res: Response) => {
        const { email } = req.body;
        const user = await this.authService.findByEmail(email)
        res.status(200).json({ message: 'Successfully Fetch User', user })
    }

    createUser = async (req: Request, res: Response) => {
        const user = await this.authService.registerUser(req.body);
        res.status(201).json({ message: 'Successfully Created new user', user })
    }

    loginUser = async (req: Request, res: Response) => {
        const user = await this.authService.loginUser(req.body);
        res.status(200).json({ message: 'You have successfully login', data: user });
    }

    findById = async (req: Request, res: Response) => {
        const id = (req.params as any).id ?? (req.body as any).id;
        const user = await this.authService.findbyId(id);
        res.status(200).json({ data: user });
    }

    fetch = async (_req: Request, res: Response) => {
        const users = await this.authService.fetch();
        res.status(200).json({ data: users });
    }

    addPermissions = async (req: Request, res: Response) => {
        const current = req.user?.sub;
        if (!current) throw new UnauthorizedError();

        const parsed = addPermissionsSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({
                message: 'Invalid permissions payload',
                issues: parsed.error.issues,
            });
        }

        const { permissions } = parsed.data;
        const { id } = req.params;
        if (!id) throw new BadRequestError('User ID is required');

        await this.authService.addPermissionToUsers(permissions, current, id);
        res.status(200).json({ message: 'Permissions updated successfully' });
    }

    removePermissions = async (req: Request, res: Response) => {
        const current = req.user?.sub;
        if (!current) throw new UnauthorizedError();

        const { permission } = req.body;

        const { id } = req.params;
        if (!id) throw new BadRequestError('User ID is required');

        await this.authService.removePermission(id, permission, current);
        res.status(200).json({ message: 'Permissions updated successfully' });
    }
}