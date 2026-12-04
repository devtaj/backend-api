import express from "express";
import communityPostController from "../controllers/communityPost.controller.js";
import auth from "../middlewares/auth.js";

const router = express.Router();

// Posts CRUD
router.post("/", auth, communityPostController.createPost);
router.get("/", auth, communityPostController.getAllPosts);
router.get("/:id", auth, communityPostController.getPostById);
router.put("/:id", auth, communityPostController.updatePost);
router.delete("/:id", auth, communityPostController.deletePost);

// Like / Unlike
router.patch("/:id/like", auth, communityPostController.toggleLike);

// Comments
router.post("/:id/comments", auth, communityPostController.addComment);
router.delete("/:postId/comments/:commentId", auth, communityPostController.deleteComment);

export default router;
