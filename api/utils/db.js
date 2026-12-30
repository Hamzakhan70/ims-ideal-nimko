import mongoose from "mongoose";
import logger from "./logger.js";

const RETRY_DELAY_MS = 5000;

// Keep retrying: a single DNS hiccup at startup (e.g. querySrv ETIMEOUT)
// used to leave the API running without a database until a manual restart.
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    logger.info("MongoDB connected");
  } catch (err) {
    logger.error(`MongoDB connection error, retrying in ${RETRY_DELAY_MS / 1000}s`, err);
    setTimeout(connectDB, RETRY_DELAY_MS);
  }
};

export default connectDB;
