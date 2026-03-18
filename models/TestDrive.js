import mongoose from "mongoose";

const TestDriveSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    aadhar: { type: String, required: true },
    license: { type: String, required: true },
    location: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.TestDrive ||
  mongoose.model("TestDrive", TestDriveSchema);
