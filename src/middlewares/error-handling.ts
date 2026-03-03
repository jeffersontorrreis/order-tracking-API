import { Request, Response, NextFunction} from "express";
import { AppError } from "@/utils/appError";
import { ZodError } from "zod";


function errorHANDling(error: any, request: Request, response: Response, next: NextFunction) {
    console.error(error)

    if (error instanceof AppError) {
        return response.status(error.statusCode).json({message: error.menssage})
    }

    if (error instanceof ZodError) {
        return response.status(400).json({
            message: "Validation error",
            issues: error.format(),
        })
    }

    return response.status(500).json({message: error?.message ?? "Internal server error"})
}

export {errorHANDling}