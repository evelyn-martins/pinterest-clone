import { Router } from "express";
import authController from "../controllers/auth-controller.js";

const authRouter = Router();

authRouter.get('/login', authController.renderLogin);
authRouter.post('/login', authController.loginUser);
authRouter.post('/logout', authController.logoutUser);

export {authRouter};