import express from "express";
import { connectDB } from "./config/db.js";
import { Appointment } from "./models/Appointment.js";
import { router } from "./routes/index.js";

const { PORT = 5000 } = process.env;
const app = express();

app.use(express.json());
app.use(express.static(new URL("../frontend/dist", import.meta.url).pathname));
app.use("/api", router);
app.use((err, req, res, next) => {
  if (!err.status) console.error(err);
  res.status(err.status || 500).json({ message: err.status ? err.message : "Server error" });
});

await connectDB();
await Appointment.init();
app.listen(PORT, () => console.log(`API on port ${PORT}`));
