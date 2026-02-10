import { Request, Response } from "express";
import User from "../models/UserModel";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const generateToken = (id: string, role: string) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET as string, {
        expiresIn: "1d",
    });
};

const registerUser = async (req: Request, res: Response) => {
    const {
        name,
        email,
        password,
        department,
        designation,
        joiningDate,
        location,
        phoneNumber,
    } = req.body;

    if (
        !name ||
        !email ||
        !password ||
        !department ||
        !designation ||
        !joiningDate ||
        !location ||
        !phoneNumber
    ) {
        return res.status(400).json({ message: "please fill all required fields" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
        return res.status(400).json({ message: "user already exists" });
    }

    const profilePic = req.file ? (req.file as any).path : "";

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
    });

    if (user) {
        return res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            department: user.department,
            designation: user.designation,
            joiningDate: user.joiningDate,
            location: user.location,
            phoneNumber: user.phoneNumber,
            profilePic: user.profilePic,
            leaveBalance: user.leaveBalance,
            token: generateToken(user._id.toString(), user.role),
        });
    } else {
        return res.status(400).json({ message: "invalid user data" });
    }
};

const loginUser = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "please fill all required fields" });
    }

    const user = await User.findOne({ email });
    if (user && (await bcrypt.compare(password, user.password))) {
        return res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            department: user.department,
            designation: user.designation,
            joiningDate: user.joiningDate,
            location: user.location,
            phoneNumber: user.phoneNumber,
            leaveBalance: user.leaveBalance,
            token: generateToken(user._id.toString(), user.role),
        });
    } else {
        return res.status(401).json({ message: "invalid email or password" });
    }
};

export { registerUser, loginUser };
