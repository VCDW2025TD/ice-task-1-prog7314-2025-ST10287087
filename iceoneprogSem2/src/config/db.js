import mongoose from "mongoose";

export const initDatabase = async (connectionString) => {
  if (!connectionString) {
    throw new Error("No MongoDB connection string provided.");
  }

  try {
    mongoose.set("strictQuery", true);
    await mongoose.connect(connectionString);
    console.log("🚀 Successfully connected to MongoDB");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    throw err;
  }
};
