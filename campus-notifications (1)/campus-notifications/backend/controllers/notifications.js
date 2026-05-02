// controllers/notifications.js
//
// Route handlers. Keeps the route file clean — all logic stays in services.

const { fetchAll, fetchTop } = require("../services/notifications");
const { Log } = require("../middleware/logger");

async function getAll(req, res) {
  try {
    const notifications = await fetchAll();
    res.json({ success: true, count: notifications.length, notifications });
  } catch (err) {
    Log("backend", "error", "controller", `getAll failed: ${err.message}`);
    res.status(500).json({ success: false, message: "Could not fetch notifications." });
  }
}

async function getTop(req, res) {
  const limit = parseInt(req.query.limit) || 10;
  try {
    const notifications = await fetchTop(limit);
    res.json({ success: true, count: notifications.length, notifications });
  } catch (err) {
    Log("backend", "error", "controller", `getTop failed: ${err.message}`);
    res.status(500).json({ success: false, message: "Could not fetch top notifications." });
  }
}

module.exports = { getAll, getTop };
