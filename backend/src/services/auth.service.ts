import { prisma } from "../config/prisma.js"
import type { user } from "../types/users.type.js"

export const isExistingUser = async (email: string) => {
    const foundUser = await prisma.user.findUnique({
        where: {
            email: email
        },
        include: {
            organization: {
                select: {
                    org_id: true,
                    role: true,
                }
            }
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

export const validateHashedToken = async (authTokenHash: string) => {
    return await prisma.user.findFirst({
        where : {
            activationTokenHash: authTokenHash,
            activationTokenExpiry: {
                gt: new Date()
            }
        }
    })
}

export const activateAdmin = async (userId: number, passwordHash: string) => {
    return await prisma.user.update({
        where: {
            user_id: userId
        },
        data: {
            passwordHash,
            isActive: true,
            activationTokenHash: null,
            activationTokenExpiry: null
        }
    })
}