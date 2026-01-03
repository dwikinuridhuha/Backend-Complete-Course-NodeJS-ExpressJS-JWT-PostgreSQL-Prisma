import "dotenv/config";
import express from "express";
// import prisma from "../src/config/db.js";
import authRoutes from "./routes/auth.js";

const app = express();

app.use("auth", authRoutes);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
