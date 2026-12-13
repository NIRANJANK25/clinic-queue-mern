import jwt from "jsonwebtoken";

export const auth = (role) => (req, res, next) => {
  try {
    req.user = jwt.verify(req.headers.authorization?.split(" ")[1], process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ message: "Please log in again" });
  }
  if (role && req.user.role !== role) return res.status(403).json({ message: "Not allowed" });
  next();
};
