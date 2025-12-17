import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  try {

    // Get Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        msg: "Access denied. Token missing",
        success: false,
        error: true,
      });
    }

    // Extract token
    const token = authHeader.split(" ")[1];

    //  Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach decoded user to request
    req.user = decoded;
    next();

  } catch (error) {

    //  Handle expired / invalid token
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        msg: "Token expired. Please login again",
        success: false,
        error: true,
      });
    }

    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        msg: "Invalid token",
        success: false,
        error: true,
      });
    }

    return res.status(500).json({
      msg: "Authentication failed",
      success: false,
      error: true,
    });
  }
};

export default authMiddleware;
