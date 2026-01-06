import { Router } from "express";
import userController from "../controllers/user-controller.js";

const userRouter = Router();

userRouter.get('/signup', userController.renderSignUp);

userRouter.post('/signup', userController.createUser);

export {userRouter};