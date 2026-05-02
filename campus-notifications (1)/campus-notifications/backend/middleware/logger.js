// middleware/logger.js

const axios = require("axios");
require("dotenv").config();

const LOG_API = process.env.API_BASE_URL; // ✅ FIXED

async function Log(stack, level, pkg, message) {
  const time = new Date().toISOString();

  // Console log (clean format)
  console.log(`[${time}] [${level}] [${pkg}] ${message}`);

  try {
    if (global.token && LOG_API) {
      await axios.post(
        `${LOG_API}/logs`,
        {
          stack: stack.toLowerCase(),     // ✅ enforce lowercase
          level: level.toLowerCase(),     // ✅ enforce lowercase
          package: pkg.toLowerCase(),     // ✅ enforce lowercase
          message,
        },
        {
          headers: {
            Authorization: `Bearer ${global.token}`,
          },
        }
      );
    }
  } catch (err) {
    // silently ignore logging failures
  }
}

function requestLogger(req, res, next) {
  res.on("finish", () => {
    const level = res.statusCode >= 400 ? "warn" : "info";

    Log(
      "backend",
      level,
      "route",
      `${req.method} ${req.originalUrl} → ${res.statusCode}`
    );
  });

  next();
}

module.exports = { Log, requestLogger };