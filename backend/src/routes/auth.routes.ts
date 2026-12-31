import { Router } from "express";
import { activateAdminAccountController, loginUserController } from "../controllers/auth.controller.js";
import { loginUserSchema, activationSchema} from "../schema/user.schema.js";
import { validate, validateQuery } from "../middlewares/validate.middleware.js";

const authRouter = Router();

// authRouter.route("/register").post(validate(registerUserSchema), registerUserController)
authRouter.route("/login").post(validate(loginUserSchema), loginUserController);

authRouter.route("/activate").post(validateQuery(activationSchema), activateAdminAccountController)

export default authRouter;