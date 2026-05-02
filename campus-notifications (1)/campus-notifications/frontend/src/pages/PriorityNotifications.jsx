// pages/PriorityNotifications.jsx
// Shows top 10 notifications sorted by priority then recency.

import React from "react";
import {
  Container, Typography, Box, CircularProgress, Alert, Divider,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import NotificationCard from "../components/NotificationCard";
import { useTopNotifications } from "../hooks/useNotifications";

function PriorityNotifications() {
  const { notifications, loading, error, readIds, markRead } = useTopNotifications();

  if (loading) return <Box display="flex" justifyContent="center" mt={8}><CircularProgress /></Box>;
  if (error) return <Container sx={{ mt: 4 }}><Alert severity="error">{error}</Alert></Container>;

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 6 }}>
      <Box display="flex" alignItems="center" gap={1} mb={1}>
        <StarIcon color="warning" />
        <Typography variant="h5" fontWeight="bold">Top Priority Notifications</Typography>
      </Box>
      <Typography variant="body2" color="text.secondary" mb={1}>
        Placement → Result → Event, newest first within each type.
      </Typography>
      <Divider sx={{ mb: 3 }} />

      {notifications.length === 0
        ? <Alert severity="info">Nothing here right now.</Alert>
        : notifications.map((n, i) => (
            <Box key={n.id}>
              <Typography variant="caption" color="text.secondary">#{i + 1}</Typography>
              <NotificationCard
                notification={n}
                isRead={readIds.has(n.id)}
                onRead={markRead}
              />
            </Box>
          ))
      }
    </Container>
  );
}

export default PriorityNotifications;
