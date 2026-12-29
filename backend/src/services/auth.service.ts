import { prisma } from "../config/prisma.js"
import type { user } from "../types/users.type.js"

export const isExistingUser = async (email: string) => {
    const foundUser = await prisma.user.findUnique({
        where: {
            email: email
        }
    })

    return foundUser;
}

export const registerUser = async (newUser: user) => {
    const user = await prisma.user.create({
        data: {
            ...newUser
        }
    });

    return user
}