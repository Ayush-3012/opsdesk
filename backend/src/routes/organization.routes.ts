import { Router } from "express";
import { createOrganizationController, deleteOrganizationController, getAllOrganizationController, getOrganizationByIdController, updateOrganizationController } from "../controllers/organization.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { roleMiddleware } from "../middlewares/role.middleware.js";

const organizationRouter = Router();
organizationRouter.use(verifyToken);
organizationRouter.use(roleMiddleware(["SuperAdmin"]));

organizationRouter.route("/").get(getAllOrganizationController).post(createOrganizationController)
organizationRouter.route("/id").get(getOrganizationByIdController).patch(updateOrganizationController).delete(deleteOrganizationController)

export default organizationRouter;