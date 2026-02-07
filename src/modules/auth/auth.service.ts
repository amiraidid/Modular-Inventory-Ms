import { IAuthRepository } from './auth.repository';
import { AuthUser } from './auth.types';
import { loginSchemaDto, registerSchemaDto } from './auth.validation';
import { NotFoundError, BadRequestError, UnauthorizedError } from '../../shared/errors';
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

export class AuthService {
    constructor(private readonly authRepository: IAuthRepository) { }

    async findByEmail(email: string): Promise<AuthUser> {
        const user = await this.authRepository.FindByEmail(email);
        if (!user) {
            throw new NotFoundError(`User with email ${email} not found`);
        }
        return user;
    }

    async registerUser(dto: registerSchemaDto): Promise<AuthUser> {
        // hash the password
        const hashedPass = await bcrypt.hash(dto.password, 10);
        const input = {
            name: dto.name,
            email: dto.email,
            password: hashedPass,
        };

        const new_user = await this.authRepository.RegisterUser(input);
        if (!new_user) {
            throw new BadRequestError('Failed to create a new user');
        }
        return new_user;
    }

    async loginUser(dto: loginSchemaDto): Promise<{ user: Omit<AuthUser, 'password'>, token: string, message: string }> {
        const user = await this.authRepository.FindByEmail(dto.email);
        if (!user) {
            throw new Error(`Not Found any user with this Email: ${dto.email}`);
        }

        const match = await bcrypt.compare(dto.password, user.password);
        if (!match) throw new UnauthorizedError('Invalid Credentials');

        const token = jwt.sign({
            sub: user.id,
            email: user.email,
            role: user.role,
        }, process.env.JWT_SECRET, { expiresIn: '1d' });

        const { password, ...result } = user;
        return { user: result, token, message: 'You have successfully logged in.' }
    }

    async findbyId(userId: string): Promise<AuthUser> {
        const user = await this.authRepository.FindById(userId);
        if (!user) {
            throw new NotFoundError(`Not Found any user with this ID: ${userId}`);
        }

        return user;
    }

    async fetch(): Promise<AuthUser[]> {
        const users = await this.authRepository.Fetch();
        if (!users || users.length !== 0) {
            throw new NotFoundError(`Not Found any users`);
        }

        return users;
    }
 }