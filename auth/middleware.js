const jwt = require("jsonwebtoken");

const auth = (requiredRole = null) => {
  return async (req, res, next) => {
    const token = req.header("Authorization")?.replace("Bearer ", "");
    if (!token) {
      return res.status(401).send({ message: "Unauthorized" });
    }

    try {
      const decoded = jwt.verify(token, process.env.SECRET_KEY);
      req.user = decoded;

      // Check role if required
      if (requiredRole && decoded.role !== requiredRole) {
        return res
          .status(403)
          .send({ message: "Access denied. Insufficient permissions" });
      }

      next();
    } catch (error) {
      res.status(401).send({ message: "Unauthorized" });
    }
  };
};

// Admin-only middleware
const adminOnly = async (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");
  if (!token) {
    return res.status(401).send({ message: "Unauthorized" });
  }

  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    req.user = decoded;

    if (decoded.role !== "admin") {
      return res.status(403).send({ message: "Access denied. Admin only." });
    }

    next();
  } catch (error) {
    res.status(401).send({ message: "Unauthorized" });
  }
};

module.exports = { auth, adminOnly };
