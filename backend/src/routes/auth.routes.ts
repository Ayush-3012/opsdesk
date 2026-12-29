import { Router } from "express";
import { loginUserController, registerUserController } from "../controllers/auth.controller.js";
import { registerUserSchema, validate, loginUserSchema} from "../schema/user.schema.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const authRouter = Router();

authRouter.route("/register").post(validate(registerUserSchema), registerUserController)
authRouter.route("/login").post(validate(loginUserSchema), loginUserController);

authRouter.route("/test").get(verifyToken, (req, res) => {
    res.status(200).json({success: true, message: "Auth route is working"});
})

export default authRouter;