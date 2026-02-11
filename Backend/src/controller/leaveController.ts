import { Request, Response } from "express";
import Leave from "../models/leaveModel";
import User from "../models/UserModel";

const calculateDays = (start: Date, end: Date) => {
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
};

const applyLeave = async (req: Request, res: Response) => {
    const { leaveType, startDate, endDate, reason } = req.body;

    if (!leaveType || !startDate || !endDate) {
        return res.status(400).json({ message: "Please provide all required fields" });
    }

    try {
        const start = new Date(startDate);
        const end = new Date(endDate);

        if (start > end) {
            return res.status(400).json({ message: "Start date cannot be after end date" });
        }

        const numberOfDays = calculateDays(start, end);
        const user = await User.findById((req as any).user._id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const type = leaveType.toLowerCase() as keyof typeof user.leaveBalance;
        const currentBalance = (user.leaveBalance as any)[type];

        if (currentBalance < numberOfDays) {
            return res.status(400).json({
                message: `Insufficient ${leaveType} leave balance. Requested: ${numberOfDays}, Available: ${currentBalance}`
            });
        }

        const overlappingLeave = await Leave.findOne({
            employeeId: user._id,
            status: { $in: ["Pending", "Approved"] },
            $or: [
                { startDate: { $lte: end }, endDate: { $gte: start } }
            ]
        });

        if (overlappingLeave) {
            return res.status(400).json({ message: "You already have a pending or approved leave for these dates" });
        }

        const leave = await Leave.create({
            employeeId: user._id,
            leaveType,
            startDate: start,
            endDate: end,
            numberOfDays,
            reason,
            status: "Pending"
        });

        console.log("Leave created:", leave);

        res.status(201).json(leave);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

const getMyLeaves = async (req: Request, res: Response) => {
    try {
        const leaves = await Leave.find({ employeeId: (req as any).user._id }).sort({ createdAt: -1 });
        res.status(200).json(leaves);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

const getAllLeaves = async (req: Request, res: Response) => {
    try {
        const leaves = await Leave.find({}).populate("employeeId", "name email department designation profilePic").sort({ createdAt: -1 });
        res.status(200).json(leaves);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

const processLeave = async (req: Request, res: Response) => {
    const { status } = req.body;

    if (!["Approved", "Rejected"].includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
    }

    try {
        const leave = await Leave.findById(req.params.id);

        if (!leave) {
            return res.status(404).json({ message: "Leave request not found" });
        }

        if (leave.status !== "Pending") {
            return res.status(400).json({ message: "This leave request has already been processed" });
        }

        if (status === "Approved") {
            const type = leave.leaveType.toLowerCase();
            const updatedUser = await User.findByIdAndUpdate(
                leave.employeeId,
                { $inc: { [`leaveBalance.${type}`]: -leave.numberOfDays } },
                { new: true }
            );

            if (!updatedUser) {
                return res.status(404).json({ message: "Employee not found" });
            }
        }

        leave.status = status;
        leave.processedBy = (req as any).user._id;
        leave.processedAt = new Date();
        await leave.save();

        res.status(200).json(leave);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

export { applyLeave, getMyLeaves, getAllLeaves, processLeave };
