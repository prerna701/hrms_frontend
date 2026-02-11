import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./src/config/db";
import authRoutes from "./src/routes/authRoutes";
import userRoutes from "./src/routes/userRoutes";
import leaveRoutes from "./src/routes/leaveRoutes";

dotenv.config();
connectDB();

const PORT = process.env.PORT || 5000;

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({
    status: "success",
    message: "Server is running",
    time: new Date().toLocaleTimeString("en-US"),
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/employee", userRoutes);
app.use("/api/leave", leaveRoutes);

app.listen(PORT, () => {
  console.log("port " + process.env.PORT);

  console.log(`Server running on http://localhost:${PORT}`);
});
