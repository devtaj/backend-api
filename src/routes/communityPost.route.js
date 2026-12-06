import express from "express";
import multer from "multer";
import communityPostController from "../controllers/communityPost.controller.js";
import auth from "../middlewares/auth.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Posts CRUD
router.post("/", upload.array("files", 10), auth, communityPostController.createPost);
router.get("/", auth, communityPostController.getAllPosts);
router.get("/by-user/:userId", auth, communityPostController.getPostsByUser);
router.get("/:id", auth, communityPostController.getPostById);
router.put("/:id", auth, communityPostController.updatePost);
router.delete("/:id", auth, communityPostController.deletePost);

// Like / Unlike
router.patch("/:id/like", auth, communityPostController.toggleLike);

// Comments
router.post("/:id/comments", auth, communityPostController.addComment);
router.delete("/:postId/comments/:commentId", auth, communityPostController.deleteComment);

export default router;
