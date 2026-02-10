import express from "express";
import { applyLeave, getMyLeaves, getAllLeaves, processLeave } from "../controller/leaveController";
import { protect, admin } from "../middleware/authMiddleWare";

const router = express.Router();

router.post("/apply", protect, applyLeave);
router.get("/my-leaves", protect, getMyLeaves);

router.get("/all", protect, admin, getAllLeaves);
router.patch("/process/:id", protect, admin, processLeave);

export default router;
