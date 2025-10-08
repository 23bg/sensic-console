// src/utils/errors/AppError.ts
export class AppError extends Error {
    public statusCode?: number;
    public code?: string;
    public details?: unknown;

    constructor(
        message: string,
        options?: { statusCode?: number; code?: string; details?: unknown }
    ) {
        super(message);
        this.name = this.constructor.name;
        this.statusCode = options?.statusCode;
        this.code = options?.code;
        this.details = options?.details;

        // Maintains proper stack trace in Node & modern browsers
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, this.constructor);
        }
    }
}
