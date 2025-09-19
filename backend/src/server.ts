import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import routes from "./routes";
import { ISSMErrorHandler } from "./middleware/error.middleware";
import {
  ISSMScheduleAgg,
} from "./scheduler/metrics.scheduler";

dotenv.config();

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || `mongodb://mongo:27017/feedbackDb`;
const CRON_EXPR = "* * * * *";

const app = express();
app.use(cors());
app.use(express.json());

app.use(routes);
app.use(ISSMErrorHandler);

const start = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("ISSM: MongoDB connected");

    const server = app.listen(PORT, () => {
      console.log(`ISSM: Server listening on port ${PORT}`);
    });

    const task = ISSMScheduleAgg(CRON_EXPR);

    const shutdown = async () => {
      console.log("ISSM: Shutting down...");
      task.stop();
      await mongoose.disconnect();
      server.close(() => process.exit(0));
    };

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  } catch (err) {
    console.error("ISSM: Startup error", err);
    process.exit(1);
  }
};

start();
