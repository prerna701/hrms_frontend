import express, { Request, Response } from "express";

const PORT = process.env.PORT || 5000;

const app = express();
app.use(express.json());

app.get("/health", (req: Request, res: Response) => {
  res.status(200).send("HRMS Backend is running healthy");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
