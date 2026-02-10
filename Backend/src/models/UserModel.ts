import mongoose, { Schema, Document } from "mongoose";

export interface User extends Document {
    name: string;
    email: string;
    password: string;
    role: "Admin" | "Employee";
    department: string;
    designation: string;
    joiningDate: Date;
    location?: string;
    phoneNumber?: string;
    profilePic?: string;
    leaveBalance: {
        casual: number;
        sick: number;
        bereavement: number;
        festival: number;
    };
    isApproved: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const UserSchema: Schema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ["Admin", "Employee"],
        default: "Employee",
    },
    department: {
        type: String,
        enum: ["IT", "HR", "Sales", "Marketing", "Finance", "Operations"],
        required: true,
    },
    designation: {
        type: String,
        enum: ["Manager", "Developer", "Designer", "QA", "HR", "Sales"],
        required: true,
    },
    joiningDate: {
        type: Date,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    phoneNumber: {
        type: String,
        required: true,
    },
    profilePic: {
        type: String,
        default: "",
    },
    leaveBalance: {
        casual: {
            type: Number,
            default: 10,
        },
        sick: {
            type: Number,
            default: 12,
        },
        bereavement: {
            type: Number,
            default: 3,
        },
        festival: {
            type: Number,
            default: 10,
        },
    },
    isApproved: {
        type: Boolean,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.model<User>("User", UserSchema);
