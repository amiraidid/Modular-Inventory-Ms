import { IAuthRepository } from './auth.repository';
import { AuthUser } from './auth.types';
import { loginSchemaDto, registerSchemaDto } from './auth.validation';
import { NotFoundError, BadRequestError, UnauthorizedError } from '../../shared/errors';
import { Role } from '../../shared/enums/user.enum';
import { ForbiddenError } from '../../shared/errors/ForbiddenError';
import { Permission } from '../../shared/enums/permission.enum';
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

export class AuthService {
    constructor(
        private readonly authRepository: IAuthRepository
    ) { }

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
        const appRole: Role = (dto.role as Role) ?? Role.CLERK;
        const input: AuthUser = {
            name: dto.name,
            email: dto.email,
            password: hashedPass,
            role: appRole,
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
            throw new NotFoundError(`Not Found any user with this Email: ${dto.email}`);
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
        if (!users || users.length === 0) {
            throw new NotFoundError(`Not Found any users`);
        }

        return users;
    }

    async addPermissionToUsers(permissions: Permission[], current: string, userId: string): Promise<{ message: string }> {
        const current_user = await this.findbyId(current);
        if (current_user.role !== Role.ADMIN) {
            throw new ForbiddenError('Forbidden Resource');
        }

        const user = await this.findbyId(userId);

        await this.authRepository.AddPermissions(permissions, user.id!);

        return { message: `You have successfully added permissions to this user ${user.name}` };
    }

    async removePermission(userId: string, permission: Permission, current: string): Promise<{ message: string }> {
        const current_user = await this.findbyId(current);
        if (current_user.role !== Role.ADMIN) {
            throw new ForbiddenError('Forbidden Resource');
        }

        const user: AuthUser = await this.findbyId(userId);
        await this.authRepository.RemovePermission(permission, user.id!)

        return { message: `Successfully removed` };
    }
}