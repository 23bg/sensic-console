// src/utils/errors/ValidationError.ts
import { AppError } from "./app-error";

export class ValidationError extends AppError {
    constructor(message: string, details?: unknown) {
        super(message, { statusCode: 400, code: "VALIDATION_ERROR", details });
    }
}
