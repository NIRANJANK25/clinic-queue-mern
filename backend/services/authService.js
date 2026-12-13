import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import { httpError } from "./httpError.js";

const session = (user) => ({
  token: jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" }),
  name: user.name,
  role: user.role,
});

export async function register({ name, email, password } = {}) {
  if (!name || !email || !password || password.length < 6)
    throw httpError(400, "Fill all fields (password: 6+ characters)");
  if (await User.exists({ email: String(email).toLowerCase() }))
    throw httpError(409, "Email already registered");
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  return session(user);
}

export async function login({ email, password } = {}) {
  const user = await User.findOne({ email: String(email).toLowerCase() });
  if (!user || !(await bcrypt.compare(String(password), user.password)))
    throw httpError(401, "Wrong email or password");
  return session(user);
}
