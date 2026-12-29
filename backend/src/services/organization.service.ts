import { prisma } from "../config/prisma.js"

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
    return await prisma.organization.findUnique({
        where: {
            org_id: orgId
        }
    })
}

export const updateOrganization = async (orgId: number, name: string) => {
    return await prisma.organization.update({
        where: {
            org_id: orgId
        },
        data: {
            name: name
        }
    })
}