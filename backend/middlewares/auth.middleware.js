// middlewares/auth.middleware.js
import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  const authHeader = req.header("Authorization");

  if (!authHeader) {
    return res.status(401).json({ error: "Access denied. No token provided." });
  }

  // Handle both "Bearer <token>" and raw "<token>"
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : authHeader.trim();

  try {
    const secret = process.env.JWT_SECRET || "your_jwt_secret"; // fallback
    const decoded = jwt.verify(token, secret);
    req.user = decoded; // { userId, email }
    next();
  } catch (error) {
    console.error("JWT verification failed:", error.message);
    return res.status(403).json({ error: "Invalid or expired token." });
  }
};

export { authMiddleware };

