import { Router } from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { roleMiddleware } from "../middlewares/role.middleware.js";
import { validateParams } from "../middlewares/validate.middleware.js";
import { createOrganizationUserController, getOrganizationUserByIdController, getOrganizationUsersController } from "../controllers/user.controller.js";
import { userIdParamsSchema } from "../schema/user.schema.js";

const userRouter = Router();

userRouter.use(verifyToken);
userRouter.use(roleMiddleware(["Admin"]));

userRouter.route("/").get(getOrganizationUsersController).post(createOrganizationUserController)

userRouter.route("/:userId").get(validateParams(userIdParamsSchema), getOrganizationUserByIdController)

export default userRouter;