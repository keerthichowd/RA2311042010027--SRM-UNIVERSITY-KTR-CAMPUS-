import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

// 🔹 Get ALL notifications
export function useAllNotifications() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${API}/notifications`)
      .then((res) => {
        setData(res.data.notifications || []);
      })
      .catch((err) => {
        console.error("Error fetching notifications:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  return { data, loading };
}

// 🔹 Get TOP notifications
export function useTopNotifications(limit = 10) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${API}/notifications?limit=${limit}`)
      .then((res) => {
        setData(res.data.notifications || []);
      })
      .catch((err) => {
        console.error("Error fetching top notifications:", err);
      })
      .finally(() => setLoading(false));
  }, [limit]);

  return { data, loading };
}