import express from "express";
import authRouter from "./routes/authRouter.js";
import cors from "cors";
import { connectDB } from "./configs/connectDB.js";
import { errorHandler } from "./middleware/errorHandler.js";
import createUserTable from "./data/createUserTable.js";
const app = express();

// Connect DB
connectDB();

// Create Table
createUserTable();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/auth", authRouter);

// Error Handling
app.use(errorHandler);
export default app;
