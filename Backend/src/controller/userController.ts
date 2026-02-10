import { Request, Response } from "express";
import User from "../models/UserModel";
import bcrypt from "bcrypt";

const getAllUsers = async (req: Request, res: Response) => {
    try {
        const users = await User.find({}).select("-password");
        const employees = users.filter((user) => user.role === "Employee");
        res.status(200).json(employees);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

const getUserProfile = async (req: Request, res: Response) => {
    try {
        const user = await User.findById((req as any).user?._id).select("-password");

        if (user) {
            res.status(200).json(user);
        } else {
            res.status(404).json({ message: "User not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

const createUser = async (req: Request, res: Response) => {
    const {
        name,
        email,
        password,
        department,
        designation,
        joiningDate,
        location,
        phoneNumber,
        role,
    } = req.body;

    try {
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "User already exists" });
        }

        const profilePic = (req as any).file ? (req as any).file.path : "";
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            department,
            designation,
            joiningDate,
            location,
            phoneNumber,
            profilePic,
            role: role || "Employee",
            isApproved: true,
        });

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            isApproved: user.isApproved,
            department: user.department,
            designation: user.designation,
            profilePic: user.profilePic,
            leaveBalance: user.leaveBalance,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

const updateUser = async (req: Request, res: Response) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;
        user.department = req.body.department || user.department;
        user.designation = req.body.designation || user.designation;
        user.role = req.body.role || user.role;
        user.location = req.body.location || user.location;
        user.phoneNumber = req.body.phoneNumber || user.phoneNumber;
        user.isApproved = req.body.isApproved !== undefined ? req.body.isApproved : user.isApproved;

        if ((req as any).file) {
            user.profilePic = (req as any).file.path;
        }

        if (req.body.password) {
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(req.body.password, salt);
        }

        const updatedUser = await user.save();

        res.status(200).json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            role: updatedUser.role,
            isApproved: updatedUser.isApproved,
            department: updatedUser.department,
            designation: updatedUser.designation,
            profilePic: updatedUser.profilePic,
            leaveBalance: updatedUser.leaveBalance,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

const deleteUser = async (req: Request, res: Response) => {
    try {
        const user = await User.findById(req.params.id);

        if (user) {
            await user.deleteOne();
            res.status(200).json({ message: "User removed" });
        } else {
            res.status(404).json({ message: "User not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

const approveEmployee = async (req: Request, res: Response) => {
    try {
        const user = await User.findById(req.params.id);

        if (user) {
            user.isApproved = true;
            await user.save();
            res.status(200).json({ message: "Employee approved successfully" });
        } else {
            res.status(404).json({ message: "Employee not found" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

const getPendingApprovals = async (req: Request, res: Response) => {
    try {
        const users = await User.find({ isApproved: false }).select("-password");
        res.status(200).json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server Error" });
    }
};

export { getAllUsers, getUserProfile, createUser, updateUser, deleteUser, approveEmployee, getPendingApprovals };
