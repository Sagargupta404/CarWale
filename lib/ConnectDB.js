import mongoose from "mongoose";

let isConnected = false;

export  default async function ConnectDB() {
  if (isConnected) return;

  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      dbName: "carWebsite",
    });
    isConnected = true;
    console.log("✅ MongoDB connected:", conn.connection.host);
  } catch (err) {
    console.error("❌ DB connection failed", err);
  }
}
