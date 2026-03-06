import { AppError } from "./AppError";

export class ForbiddenError extends AppError {
    constructor(message = 'Forbidden resource') {
        super(message, 'FORBIDDEN', 403);
    }
}