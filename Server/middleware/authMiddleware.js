const jwt = require("jsonwebtoken");
const User = require("../models/User");

const authMiddleware = async (req, res, next) => {
  const authorizationHeader = req.headers["authorization"];

  if (!authorizationHeader) {
    return res.status(401).json({
      message: "Authorization header missing",
      success: false
    });
  }

  const token = authorizationHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Token missing",
      success: false
    });
  }

  jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
    if (err) {
      return res.status(401).json({
        message: "Token is not valid",
        success: false
      });
    }

    try {
      const user = await User.findById(decoded.id);

      if (!user) {
        return res.status(401).json({
          message: "User not found",
          success: false
        });
      }

      req.user = user;
      next();
    } catch (error) {
      return res.status(500).json({
        message: "Server error",
        success: false
      });
    }
  });
};

module.exports = authMiddleware;
