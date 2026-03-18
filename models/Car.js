import mongoose from "mongoose";

const CarSchema = new mongoose.Schema({
  brand: { type: String, required: true },   // e.g. Honda
  model: { type: String, required: true },   // e.g. City
  year: { type: Number, required: true },
  price: { type: Number, required: true },
  fuel: { type: String, enum: ["Petrol", "Diesel", "EV", "Hybrid"], required: true },
  mileage: { type: Number }, // optional
  image: { type: String },   // URL of car image
}, { timestamps: true });

export default mongoose.models.Car || mongoose.model("Car", CarSchema);
