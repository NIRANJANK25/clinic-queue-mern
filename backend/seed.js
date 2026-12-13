import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import bcrypt from "bcryptjs";
import { User } from "./models/User.js";

await connectDB();
await User.updateOne(
  { email: "doctor@clinic.test" },
  { name: "Dr. Priya", password: await bcrypt.hash("doctor123", 10), role: "doctor" },
  { upsert: true }
);
console.log("Doctor account ready");
await mongoose.disconnect();
