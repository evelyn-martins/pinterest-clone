import { Router } from "express";
import { isAuth } from "../middleware/auth.js";
import postController from "../controllers/post-controller.js";

const postRouter = Router();

postRouter.get('/publish', isAuth, postController.renderPublish);
postRouter.post('/publish', isAuth, postController.publishPost);
postRouter.get('/posts', postController.getAllPosts);
postRouter.post('/:id/like', postController.likePost);

export {postRouter};