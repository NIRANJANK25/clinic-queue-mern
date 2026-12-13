import { Appointment } from "../models/Appointment.js";
import { httpError } from "./httpError.js";

const SLOTS = ["10:00", "10:15", "10:30", "10:45", "11:00", "11:15", "11:30", "11:45"];
const today = () => new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD

export async function getQueue(user) {
  const list = await Appointment.find({ date: today() }).sort("token").populate("patient", "name");
  const waiting = list.filter((a) => a.status === "waiting");
  const mine = waiting.find((a) => String(a.patient._id) === user.id);
  return {
    current: waiting[0]?.token ?? null,
    mine: mine ? { token: mine.token, slot: mine.slot, ahead: waiting.indexOf(mine) } : null,
    free: SLOTS.filter((s) => !list.some((a) => a.slot === s)),
    booked: list.length,
    waiting: waiting.length,
    // only the doctor sees patient names
    list: user.role === "doctor"
      ? waiting.map((a) => ({ id: a._id, token: a.token, slot: a.slot, name: a.patient.name }))
      : [],
  };
}

export async function book(patientId, slot) {
  if (!SLOTS.includes(slot)) throw httpError(400, "Invalid slot");
  const date = today();
  if (await Appointment.exists({ date, patient: patientId, status: "waiting" }))
    throw httpError(409, "You already have a booking today");
  try {
    await Appointment.create({ patient: patientId, date, slot, token: SLOTS.indexOf(slot) + 1 });
  } catch (err) {
    if (err.code !== 11000) throw err;
    throw httpError(409, "Slot just got taken");
  }
}

export const callNext = () =>
  Appointment.findOneAndUpdate(
    { date: today(), status: "waiting" },
    { status: "done" },
    { sort: { token: 1 } }
  );

// Deleting the booking frees the slot for someone else
export const cancel = (patientId) =>
  Appointment.deleteOne({ date: today(), patient: patientId, status: "waiting" });

// Patient did not come: move on without marking as done
export const skip = () =>
  Appointment.findOneAndUpdate(
    { date: today(), status: "waiting" },
    { status: "missed" },
    { sort: { token: 1 } }
  );
