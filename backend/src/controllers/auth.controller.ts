import type { NextFunction, Request, Response } from "express";
import type {user} from "../types/users.type.js"
import { isExistingUser, registerUser } from "../services/auth.service.js";
import bcrypt from "bcrypt"
import { generateToken } from "../middlewares/auth.middleware.js";

export const registerUserController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {name, email, password} = req.body;

        const foundUser =  await isExistingUser(email);
        if(foundUser){
            return res.status(400).json({success: false, message: "User already exists"});
        }

        const passwordHash = await bcrypt.hash(password, 10)

        const newUser: user = {
            name,
            email,
            passwordHash
        }

        const user = await registerUser(newUser)

        return res.status(201).json({success: true, message: "User created successfully", data: user});
    } catch (error) {
        next(error);
    }
}

export const loginUserController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {email, password} = req.body;

        const foundUser = await isExistingUser(email);

        const passwordMatch = foundUser ? await bcrypt.compare(password, foundUser.passwordHash) : false;

        if(!foundUser || !passwordMatch){
            return res.status(400).json({success: false, message: "Invalid email or password"});
        }

        const token = generateToken({id: foundUser.user_id, role: foundUser.platformRole, email: foundUser.email});

        return res.status(200).json({success: true, message: "User logged in successfully", data: foundUser, token: token});

    } catch (error) {
        next(error);
    }
}