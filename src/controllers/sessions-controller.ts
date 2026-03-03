import {  Request, Response} from "express";
import prisma from "@/database/prisma";
import { z } from "zod"
import { AppError } from "@/utils/appError";
import { authConfig } from "@/infra/securityConfig/auth";
import { sign } from "jsonwebtoken";
import { compare } from "bcrypt";

class SessionsController {
    async create(request: Request, response: Response) {
        const bodySchema = z.object({
            email: z.string().email(),
            password: z.string().min(6)
        });

        const { email, password } = bodySchema.parse(request.body);

        const user = await prisma.user.findFirst({ where: { email }});

        if (!user) {
            throw new AppError("credentials are invalid", 401);
        }

        const passwordMatches = await compare(password, user.password); 

        if (!passwordMatches) {
            throw new AppError("credentials are invalid", 401);
        }

        const { secret, expiresIn } = authConfig.jwt;

        const token = sign({ role: user.role ?? "customer" }, secret, {
            subject: user.id,
            expiresIn,
        });

        
        

        return response.json({ token });
    }
}

export { SessionsController };