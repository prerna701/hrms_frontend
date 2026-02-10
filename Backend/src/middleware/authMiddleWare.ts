import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import User from "../models/UserModel";

export const protect = async (req: Request, res: Response, next: NextFunction) => {
    let token: string | undefined;
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        try {
            token = req.headers.authorization.split(" ")[1];

            if (!token) {
                res.status(401).json({ message: "Not authorized, token missing" });
                return;
            }

            const secret = process.env.JWT_SECRET;
            if (!secret) {
                throw new Error("JWT_SECRET is not defined in environment variables");
            }

            const decoded: any = jwt.verify(token, secret);
            req.user = await User.findById(decoded.id).select("-password");
            next();
        } catch (error) {
            console.error(error);
            res.status(401).json({ message: "Not authorized" });
        }
    } else {
        res.status(401).json({ message: "Not authorized, no token" });
    }
}

export const admin = (req: Request, res: Response, next: NextFunction) => {
    if (req.user && req.user.role === "Admin") {
        next();
    } else {
        res.status(403).json({ message: "Not authorized as admin" });
    }
}
