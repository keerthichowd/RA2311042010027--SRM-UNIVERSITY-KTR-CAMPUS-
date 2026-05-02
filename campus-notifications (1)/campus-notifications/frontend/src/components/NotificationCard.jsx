import React from "react";
import { Card, CardContent, Typography, Chip, Box } from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import SchoolIcon from "@mui/icons-material/School";
import EventIcon from "@mui/icons-material/Event";

const typeStyle = {
  Placement: { color: "success", icon: <WorkIcon fontSize="small" /> },
  Result: { color: "warning", icon: <SchoolIcon fontSize="small" /> },
  Event: { color: "info", icon: <EventIcon fontSize="small" /> },
};

function formatDate(str) {
  if (!str) return "";
  return new Date(str).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function NotificationCard({ notification, isRead, onRead }) {
  const id = notification.ID || notification.id;
  const type = notification.Type || notification.type;
  const message =
    notification.Message || notification.message || notification.title;
  const timestamp =
    notification.Timestamp ||
    notification.timestamp ||
    notification.createdAt;

  const style = typeStyle[type] || { color: "default", icon: null };

  return (
    <Card
      onClick={() => !isRead && onRead(id)}
      sx={{
        mb: 2,
        cursor: isRead ? "default" : "pointer",
        opacity: isRead ? 0.55 : 1,
        border: isRead ? "1px solid #ddd" : "1px solid #1976d2",
        boxShadow: isRead ? 0 : 2,
        transition: "all 0.2s",
        "&:hover": { boxShadow: isRead ? 0 : 4 },
      }}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
          <Chip
            icon={style.icon}
            label={type || "General"}
            color={style.color}
            size="small"
          />
          <Typography variant="caption" color="text.secondary">
            {formatDate(timestamp)}
          </Typography>
        </Box>

        <Typography variant="subtitle1" fontWeight={isRead ? "normal" : "bold"} gutterBottom>
          {message}
        </Typography>

        {!isRead && (
          <Typography variant="caption" color="primary" sx={{ mt: 1, display: "block" }}>
            Click to mark as read
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}

export default NotificationCard;