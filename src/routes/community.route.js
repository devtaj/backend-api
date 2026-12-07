import express from "express";
import multer from "multer";
import communityController from "../controllers/community.controller.js";
import auth from "../middlewares/auth.js";
import roleBasedAuth from "../middlewares/roleBasedAuth.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/register", upload.fields([{ name: "profileImage", maxCount: 1 }]), communityController.register);
router.post("/login", communityController.login);
router.get("/counts", communityController.getCounts);
router.get("/", auth, communityController.getAll);
router.put("/update-image", upload.single("profileImage"), auth, communityController.updateImage);
router.patch("/:id/follow", auth, communityController.toggleFollow);
router.get("/:id", auth, communityController.getOne);
router.put("/:id", auth, roleBasedAuth, communityController.update);
router.delete("/:id", auth, roleBasedAuth, communityController.remove);

export default router;
