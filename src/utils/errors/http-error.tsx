// src/utils/errors/HttpError.ts
import { AppError } from "./app-error";

export class HttpError extends AppError {
    constructor(
        message: string,
        statusCode: number,
        details?: unknown
    ) {
        super(message, { statusCode, code: `HTTP_${statusCode}`, details });
    }
}

