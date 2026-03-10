import AuthController from "./auth_controller.js";
import express from "express";
import validate from "../middlewares/validate_middleware.js"
import {loginSchema, signUpSchema} from "../validators/authValidator.js"

const authRouter = express.Router();

authRouter.post('/signup', validate(signUpSchema), AuthController.signup);

authRouter.post('/login', validate(loginSchema), AuthController.login);

export default authRouter;


