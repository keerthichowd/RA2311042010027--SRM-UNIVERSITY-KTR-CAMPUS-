// api/index.js
// All backend calls live here. Components never use fetch/axios directly.

import axios from "axios";
import Log from "../utils/logger";

const http = axios.create({
  baseURL: process.env.REACT_APP_BACKEND || "http://localhost:5000",
});

export async function getAllNotifications() {
  Log("frontend", "info", "api", "Fetching all notifications...");
  const res = await http.get("/notifications");
  return res.data.notifications;
}

export async function getTopNotifications(limit = 10) {
  Log("frontend", "info", "api", `Fetching top ${limit} notifications...`);
  const res = await http.get(`/notifications/top?limit=${limit}`);
  return res.data.notifications;
}
