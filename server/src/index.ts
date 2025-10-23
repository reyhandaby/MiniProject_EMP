import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

import authRoutes from "./routes/authRoutes";
import eventRoutes from "./routes/eventRoutes";
//import transactionRoutes from "./routes/transactionRoutes";
//import reviewRoutes from "./routes/reviewRoutes";
//import referralRoutes from "./routes/referralRoutes";

dotenv.config();
const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
//app.use("/api/transactions", transactionRoutes);
//app.use("/api/reviews", reviewRoutes);
//app.use("/api/referrals", referralRoutes);

app.get("/", (req, res) => res.send("Event Management API Running ✅"));

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
