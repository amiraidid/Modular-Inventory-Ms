import { AppError } from "./AppError";

export class BadRequestError extends AppError {
    constructor(message = "Bad Request") {
        super(message, 'BAD_REQUEST', 400)
    }
}