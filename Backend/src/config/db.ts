import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
    try {
        const connection = await mongoose.connect(process.env.MONGODB_URI as string);
        console.log("MongoDB Connected: " + connection.connection.host);
    } catch (error) {
        if (error instanceof Error) {
            console.error("Error: " + error.message);
        } else {
            console.error("An unknown error occurred during database connection");
        }
        process.exit(1);
    }
}

export default connectDB;