import mongoose, { Schema, Document } from "mongoose";

export interface Leave extends Document {
    employeeId: mongoose.Types.ObjectId;
    leaveType: "Casual" | "Sick" | "Bereavement" | "Festival";
    startDate: Date;
    endDate: Date;
    numberOfDays: number;
    reason?: string;
    status: "Pending" | "Approved" | "Rejected";
    createdAt: Date;
    updatedAt: Date;
    processedBy?: mongoose.Types.ObjectId;
    processedAt?: Date;
}

const LeaveSchema: Schema = new Schema({
    employeeId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    leaveType: {
        type: String,
        enum: ["Casual", "Sick", "Bereavement", "Festival"],
        required: true,
    },
    startDate: {
        type: Date,
        required: true,
    },
    endDate: {
        type: Date,
        required: true,
    },
    numberOfDays: {
        type: Number,
        required: true,
    },
    reason: {
        type: String,
    },
    status: {
        type: String,
        enum: ["Pending", "Approved", "Rejected"],
        default: "Pending",
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
    processedBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
    processedAt: {
        type: Date,
    },
});

export default mongoose.model<Leave>("Leave", LeaveSchema);
