export abstract class AppError extends Error {
  public readonly code: string;
  public readonly status: number;
  public readonly isOperational = true;

  protected constructor(message: string, code: string, status: number) {
    super(message);
    this.code = code;
    this.status = status;
    Error.captureStackTrace(this, this.constructor);
  }
}
