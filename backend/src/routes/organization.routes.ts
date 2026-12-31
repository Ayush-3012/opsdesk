import { Router } from "express";
import { createOrganizationController, deleteOrganizationController, getAllOrganizationController, getOrganizationByIdController, updateOrganizationController, createAdminInOrganizationController } from "../controllers/organization.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { roleMiddleware } from "../middlewares/role.middleware.js";
import { validate, validateParams } from "../middlewares/validate.middleware.js";
import { createOrganizationSchema, organizationIdParamsSchema, updateOrganizationSchema } from "../schema/organization.schema.js";

const organizationRouter = Router();
organizationRouter.use(verifyToken);
organizationRouter.use(roleMiddleware(["SuperAdmin"]));

organizationRouter.route("/").get(getAllOrganizationController).post(validate(createOrganizationSchema), createOrganizationController)

organizationRouter.route("/:id").get(validateParams(organizationIdParamsSchema), getOrganizationByIdController).patch(validateParams(organizationIdParamsSchema), validate(updateOrganizationSchema), updateOrganizationController).delete(validateParams(organizationIdParamsSchema) ,deleteOrganizationController)

organizationRouter.route("/:id/admin").post(validateParams(organizationIdParamsSchema), createAdminInOrganizationController)

export default organizationRouter;