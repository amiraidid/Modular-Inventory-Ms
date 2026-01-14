import { Request, Response } from "express";
import { AuthService } from "./auth.service";


export class AuthController {
    constructor (private readonly authService: AuthService) {}

    findUserByEmail = async (req: Request, res: Response) => {
        const { email } = req.body;
        const user = await this.authService.findByEmail(email)
        res.status(200).json({ message: 'Successfully Fetch User', user })
    }

    createUser = async(req: Request, res: Response) => {
        const user = await this.authService.registerUser(req.body);
        res.status(201).json({ message: 'Successfully Created new user', user })
    }

    loginUser = async(req: Request, res: Response) => {
        const user = await this.authService.loginUser(req.body);
        res.status(200).json({ message: 'You have successfully login', data: user });
    }
}