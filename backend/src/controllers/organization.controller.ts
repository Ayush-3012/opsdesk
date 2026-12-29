import type { NextFunction, Request, Response } from "express";
import { createOrganization, getAllOrganizations, getOrganizationById, updateOrganization } from "../services/organization.service.js";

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

        if(!name?.trim())
            return res.status(400).json({ error: "Valid name is required" });

        const newOrganization = await createOrganization(name)

        return res.status(201).json({success: true, messag: "Organization created successfully", data: newOrganization})
    } catch (error) {
        next(error);
    }
}

export const getOrganizationByIdController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const orgId = Number(req.params.id);

        if (Number.isNaN(orgId)) {
            return res.status(400).json({ error: "Invalid organization ID" });
        }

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

        if (Number.isNaN(orgId) || !name?.trim()) {
            return res.status(400).json({ error: "Valid ID and name are required" });
        }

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
        
    } catch (error) {
        next(error);
    }
}