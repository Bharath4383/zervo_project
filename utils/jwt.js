const jwt = require("jsonwebtoken");
require("dotenv").config();

/**
 * Generate JWT Token
 * @param {Object} payload
 * @returns {String} JWT Token
 */
const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });
};

module.exports = generateToken;