import { prisma } from "../config/prisma.js"
import { Prisma } from "../generated/prisma/client.js";
import type { user } from "../types/users.type.js";
import crypto from "crypto";

export const getAllOrganizations = async () => {
    return await prisma.organization.findMany();
}

export const createOrganization = async (name: string) => {
    return await prisma.organization.create({
        data: {
            name
        }
    })
}

export const getOrganizationById = async (orgId: number) => {
    try {
        return await prisma.organization.findUnique({
        where: {
            org_id: orgId
        }
    })
    } catch (error: any) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
            return null;
        }
        throw error;
    }
}

export const updateOrganization = async (orgId: number, name: string) => {
    try {
        return await prisma.organization.update({
            where: {
                org_id: orgId
            },
            data: {
                name: name
            }
        })
    } catch (error: any) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
            return null;
        }
        throw error;
    }
}

export const deleteOrganization = async(orgId: number) => {
    try {
        return await prisma.organization.delete({
            where: {
                org_id: orgId
            }
        })
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
            return null;
        }
        throw error;
    }
}

export const checkUserInOrganization = async (orgId: number, email: string) => {
    return await prisma.organizationMembership.findFirst({
        where: {
            organization: {
                org_id: orgId
            },
            user: {
                email: email
            }
        }
    })
}

export const createUserInOrganization = async (orgId: number, orgUser: user) => {
        const token = crypto.randomBytes(12).toString("hex");
        const tokenHash = crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");

        const expiry = new Date(Date.now() + 24 * 60 * 60 * 1000);
        
        const createdUser =  await prisma.user.create({
            data: {
                name: orgUser.name,
                email: orgUser.email,
                isActive: false,
                activationTokenHash: tokenHash,
                activationTokenExpiry: expiry,

                organization: {
                    create: {
                        role: orgUser.role,
                        organization: {
                            connect: {
                                org_id: orgId
                            }
                        }
                    }
                }
            },
            select: {
                user_id: true,
                email: true,
                name: true,
                isActive: true,
                organization: {
                    select: {
                        role: true,
                        organization: {
                            select: {
                                org_id: true,
                                name: true
                            }
                        }
                    }
                }
            }
        })

        return {createdUser, token};
}