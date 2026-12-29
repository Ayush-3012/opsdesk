import jwt from "jsonwebtoken"
import { env } from "../config/env.js"
import type { NextFunction, Request, Response } from "express"

export interface AuthRequest extends Request {
    user?: any;
}

export const generateToken = (payload: object) => {
    return jwt.sign(payload, env.JWT_SECRET, {expiresIn: "1d"})
}

export const verifyToken = (req: AuthRequest, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(' ')[1];

    if(!token){
        return res.status(401).json({ error: "Unaouthorized" });
    }

    try {
        const decoded = jwt.verify(token, env.JWT_SECRET)
        req.user = decoded;
        console.log(req.user)
        next();
    } catch (error) {
        return res.status(401).json({ error: "Invalid token" });
    }
}