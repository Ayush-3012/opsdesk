import type { NextFunction, Request, Response } from "express";
import type {user} from "../types/users.type.js"
import { activateAdmin, isExistingUser, registerUser, validateHashedToken } from "../services/auth.service.js";
import bcrypt from "bcrypt"
import { generateToken } from "../middlewares/auth.middleware.js";
import crypto from "crypto"

// const getOrganization = (organizations: any) => {
//     // yha hm user ka organization check krnge.. jb length > 1 ho jaega to is fucntion ko call krnge.. jo ki selected organization ko db se validate krega ki user us org se hai ya nhi - 

//     return ''
// }

// export const registerUserController = async (req: Request, res: Response, next: NextFunction) => {
//     try {
//         const {name, email, password} = req.body;

//         const foundUser =  await isExistingUser(email);
//         if(foundUser){
//             return res.status(400).json({success: false, message: "User already exists"});
//         }

//         const passwordHash = await bcrypt.hash(password, 10)

//         const newUser: user = {
//             name,
//             email,
//             passwordHash,
//             isActive: true,
//         }

//         const user = await registerUser(newUser)

//         return res.status(201).json({success: true, message: "User created successfully", data: user});
//     } catch (error) {
//         next(error);
//     }
// }

export const loginUserController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {email, password} = req.body;

        const foundUser = await isExistingUser(email);

        if(!foundUser?.passwordHash || !foundUser?.isActive){
            return res.status(400).json({success: false, message: "Invalid email or password"});
        }

        const passwordMatch = foundUser ? await bcrypt.compare(password, foundUser.passwordHash) : false;

        if(!foundUser || !passwordMatch){
            return res.status(400).json({success: false, message: "Invalid email or password"});
        }

        if(foundUser?.platformRole === 'User' && foundUser.organization?.length < 1){
            return res.status(403).json({
                success: false,
                message: "Login rejected"
            });
        }

        const loggedInUserRole = foundUser.platformRole === "User"
                ? foundUser.organization[0]?.role
                : foundUser.platformRole;

        const organizationId = foundUser.platformRole === "User"
        ? foundUser.organization[0]?.org_id
        : null;

        // if(foundUser.organization?.length > 1){
        //     loggedInUserRole = getOrganization(foundUser.organization);
        // }

        const token = generateToken({id: foundUser.user_id, orgId: organizationId, role: loggedInUserRole, email: foundUser.email});
        
        const loggedInUser = {
            userId: foundUser.user_id,
            name: foundUser.name,
            email: foundUser.email,
            role: loggedInUserRole,
            isActive: foundUser.isActive
        }

        return res.status(200).json({success: true, message: "User logged in successfully", data: loggedInUser, token: token});

    } catch (error) {
        next(error);
    }
}

export const activateAdminAccountController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const authToken = req.query.token;

        if (typeof authToken !== "string" || !authToken) {
            return res.status(400).json({
                success: false,
                message: "Activation token is required"
            });    
        }
        
        const authTokenHash = crypto
                .createHash("sha256")
                .update(authToken)
                .digest("hex");

        const foundUser = await validateHashedToken(authTokenHash);
        if(!foundUser){
            return res.status(400).json({success: false, message: "Invalid or expired activation token"});
        }
        const {password} = req.body;
        const passwordHash = await bcrypt.hash(password, 10)

        await activateAdmin(foundUser.user_id, passwordHash)

        return res.status(200).json({success: true, message: "Account activated successfully"})

    } catch (error) {
        next(error);
    }
}