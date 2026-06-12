import express from "express";
import { AuthController } from "../controllers/authController.js";

const controller = AuthController.getInstance();
const authRouter = express.Router();

authRouter.post("/login", controller.login);
authRouter.post("/register", controller.create);
authRouter.post("/refresh", controller.refresh);

export default authRouter;
