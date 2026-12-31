import type { NextFunction, Request, Response } from "express";
import { checkUserInOrganization, createUserInOrganization, createOrganization, deleteOrganization, getAllOrganizations, getOrganizationById, updateOrganization } from "../services/organization.service.js";
import type { user } from "../types/users.type.js";

export const getAllOrganizationController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const allOrganizations = await getAllOrganizations();

        return res.status(200).json({success: true, message: "All organizations fetched successfully", data: allOrganizations});
    } catch (error) {
        next(error);
    }
}

export const createOrganizationController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {name} = req.body;

        const newOrganization = await createOrganization(name)

        return res.status(201).json({success: true, messag: "Organization created successfully", data: newOrganization})
    } catch (error) {
        next(error);
    }
}

export const getOrganizationByIdController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const orgId = Number(req.params.id);

        const foundOrganization = await getOrganizationById(orgId);

        if (!foundOrganization) {
            return res.status(404).json({ error: "Organization not found" });
        }

        return res.status(200).json({success: true, message: "Organization fetched successfully", data: foundOrganization});
    } catch (error) {
        next(error);
    }
}

export const updateOrganizationController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const orgId = Number(req.params.id);
        const {name} = req.body;

        const updatedOrganization = await updateOrganization(orgId, name)

        if (!updatedOrganization) {
            return res.status(404).json({ error: "Organization not found" });
        }

        return res.status(200).json({success: true, message: "Organization updated successfully", data: updatedOrganization});

    } catch (error) {
        next(error);
    }
}

export const deleteOrganizationController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const orgId = Number(req.params.id);

        const deletedOrganization = await deleteOrganization(orgId)

        if (!deletedOrganization) {
            return res.status(404).json({ error: "Organization not found" });
        }

        return res.status(204).json({success: true, message: "Organization updated successfully"});
    } catch (error) {
        next(error);
    }
}

export const createAdminInOrganizationController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const orgId = Number(req.params.id);
        const {email, name} = req.body;

        const foundOrganization = await getOrganizationById(orgId);

        if (!foundOrganization) {
            throw new Error("Organization not found");
        }

        const existingAdmin = await checkUserInOrganization(orgId, email);
        if(existingAdmin) {
            return res.status(400).json({success: false, message: "Admin with this email already exists in the organization"});
        }

        const orgAdmin: user = {
            email, 
            name,
            role: "Admin",
            isActive: false
        }

        const {createdUser, token} = await createUserInOrganization(orgId, orgAdmin);

        const activationLink = `${process.env.FRONTEND_URL}/activate?token=${token}`;

        return res.status(201).json({success: true, message: "Admin created for the organization", data: {admin: createdUser, activationLink}})
    } catch (error) {
        next(error);
    }
}