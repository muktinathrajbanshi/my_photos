import jwt from "jsonwebtoken";

export const requireAuth = (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer")) {
      res.status(401).json({ message: "Authentication required" });
      return;
    }
    res.json({ user });
  } catch (error) {}
};
