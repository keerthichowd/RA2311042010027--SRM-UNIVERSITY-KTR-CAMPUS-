// services/notifications.js
// Fetch notifications and sort by priority

const axios = require("axios");
const { Log } = require("../middleware/logger");
const { getToken } = require("./auth"); // ✅ correct path (same folder)
require("dotenv").config();

const API = process.env.API_BASE_URL;

// Priority mapping
const priority = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

// Sort function
function sortByPriority(list) {
  return [...list].sort((a, b) => {
    const typeA = a.Type || a.type;
    const typeB = b.Type || b.type;

    const pA = priority[typeA] ?? 0;
    const pB = priority[typeB] ?? 0;

    if (pB !== pA) return pB - pA;

    const dateA = new Date(a.Timestamp || a.timestamp || 0);
    const dateB = new Date(b.Timestamp || b.timestamp || 0);

    return dateB - dateA;
  });
}

// Fetch all notifications
async function fetchAll() {
  Log("backend", "info", "service", "Fetching notifications...");

  const token = await getToken();

  try {
    const res = await axios.get(`${API}/notifications`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const list = res.data.notifications || res.data || [];

    Log("backend", "info", "service", `Fetched ${list.length} notifications`);

    return sortByPriority(list);

  } catch (err) {
    if (err.response?.status === 401) {
      Log("backend", "warn", "service", "Token expired, retrying...");

      const newToken = await getToken();

      const retry = await axios.get(`${API}/notifications`, {
        headers: { Authorization: `Bearer ${newToken}` },
      });

      const list = retry.data.notifications || retry.data || [];
      return sortByPriority(list);
    }

    Log("backend", "error", "service", err.message);
    throw err;
  }
}

// Fetch top N
async function fetchTop(n = 10) {
  const sorted = await fetchAll();
  return sorted.slice(0, n);
}

module.exports = { fetchAll, fetchTop };