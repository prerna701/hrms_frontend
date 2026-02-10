import express from "express";
import { getAllUsers, getUserProfile, createUser, updateUser, deleteUser } from "../controller/userController";
import { protect, admin } from "../middleware/authMiddleWare";
import { upload } from "../utils/storage";

const router = express.Router();

router.get("/getAllEmployees", protect, admin, getAllUsers);
router.get("/getEmployeeProfile", protect, getUserProfile);

router.post("/createEmployee", protect, admin, upload.single("profilePic"), createUser);
router.patch("/updateEmployee/:id", protect, admin, upload.single("profilePic"), updateUser);
router.delete("/deleteEmployee/:id", protect, admin, deleteUser);

export default router;
