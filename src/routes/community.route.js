import express from "express";
import communityController from "../controllers/community.controller.js";
import auth from "../middlewares/auth.js";
import roleBasedAuth from "../middlewares/roleBasedAuth.js";

const router = express.Router();

router.post("/register", communityController.register);
router.get("/", auth, communityController.getAll);
router.get("/:id", auth, communityController.getOne);
router.put("/:id", auth, roleBasedAuth, communityController.update);
router.delete("/:id", auth, roleBasedAuth, communityController.remove);

export default router;
