import express from "express";
import { config } from "dotenv";
import moveRoutes from "./routes/move.js";
import { connectDB, disconnectDB } from "./config/db.js";

config();
connectDB();

const app = express();

app.use("/movies", moveRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});

process.on("unhandledRejection", (err) => {
  console.error(err.stack);
  server.close(async () => {
    await disconnectDB();
    process.exit(1);
  });
});

process.on("uncaughtException", async (err) => {
  console.error(err.stack);
  await disconnectDB();
  process.exit(1);
});

process.on("SIGTERM", (err) => {
  console.error(err.stack);
  server.close(async () => {
    await disconnectDB();
    process.exit(0);
  });
});
