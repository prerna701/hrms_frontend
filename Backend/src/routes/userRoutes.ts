import express from "express";
import { getAllUsers, getUserProfile, createUser, updateUser, deleteUser, approveEmployee, getPendingApprovals } from "../controller/userController";
import { protect, admin } from "../middleware/authMiddleWare";
import { upload } from "../utils/storage";

const router = express.Router();

// Employee routes(Abhishek's commit)
router.get("/getAllEmployees", protect, admin, getAllUsers);
router.get("/getEmployeeProfile", protect, getUserProfile);

// Admin routes for employee management (Abhishek's commit)
router.post("/createEmployee", protect, admin, upload.single("profilePic"), createUser);
router.patch("/updateEmployee/:id", protect, admin, upload.single("profilePic"), updateUser);
router.delete("/deleteEmployee/:id", protect, admin, deleteUser);

// endpoints for employee approval by admin (Abhishek's commit)
router.get("/getPendingApprovals", protect, admin, getPendingApprovals);
router.patch("/approveEmployee/:id", protect, admin, approveEmployee);

export default router;
