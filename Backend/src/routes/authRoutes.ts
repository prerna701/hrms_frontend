import express from "express";
import { registerUser, loginUser } from "../controller/authController";
import { upload } from "../utils/storage";

const router = express.Router();

router.post("/register", upload.single("profilePic"), registerUser);
router.post("/login", loginUser)

export default router;