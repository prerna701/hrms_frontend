import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import User from "../models/UserModel";
import connectDB from "../config/db";

dotenv.config();

const seedUsers = async () => {
    try {
        await connectDB();

        console.log("Connected to MongoDB...");

        // Check if users already exist to avoid duplicates
        const adminExists = await User.findOne({ email: "admin@hrms.com" });
        const employeeExists = await User.findOne({ email: "employee@hrms.com" });

        if (adminExists && employeeExists) {
            console.log("Test users already exist. Skipping seed.");
            process.exit(0);
        }

        // Hash passwords
        const salt = await bcrypt.genSalt(10);
        const adminPassword = await bcrypt.hash("admin123", salt);
        const employeePassword = await bcrypt.hash("employee123", salt);

        const adminData = {
            name: "Admin User",
            email: "admin@hrms.com",
            password: adminPassword,
            role: "Admin",
            department: "HR",
            designation: "Manager",
            joiningDate: new Date(),
            location: "New York",
            phoneNumber: "1234567890",
            isApproved: true,
            leaveBalance: {
                casual: 12,
                sick: 12,
                bereavement: 5,
                festival: 10
            }
        };

        const employeeData = {
            name: "John Employee",
            email: "employee@hrms.com",
            password: employeePassword,
            role: "Employee",
            department: "IT",
            designation: "Developer",
            joiningDate: new Date(),
            location: "Remote",
            phoneNumber: "0987654321",
            isApproved: true,
            leaveBalance: {
                casual: 10,
                sick: 10,
                bereavement: 3,
                festival: 10
            }
        };

        if (!adminExists) {
            await User.create(adminData);
            console.log("Admin user created");
        }

        if (!employeeExists) {
            await User.create(employeeData);
            console.log("Employee user created");
        }

        console.log("Database seeded successfully!");
        process.exit(0);
    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1);
    }
};

seedUsers();
