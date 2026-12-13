import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: String, required: true },
  slot: { type: String, required: true },
  token: { type: Number, required: true },
  status: { type: String, enum: ["waiting", "done", "missed"], default: "waiting" },
});
// The database itself blocks double booking
appointmentSchema.index({ date: 1, slot: 1 }, { unique: true });

export const Appointment = mongoose.model("Appointment", appointmentSchema);
