import React, { useState } from "react";
import {
  Container,
  Typography,
  Box,
  ToggleButton,
  ToggleButtonGroup,
  Pagination,
  CircularProgress,
  Alert,
} from "@mui/material";
import NotificationCard from "../components/NotificationCard";
import { useAllNotifications } from "../hooks/useNotifications";

const PAGE_SIZE = 5;

function AllNotifications() {
  const {
    data: notifications = [],
    loading,
  } = useAllNotifications();

  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={8}>
        <CircularProgress />
      </Box>
    );
  }

  const filtered =
    filter === "All"
      ? notifications
      : notifications.filter((n) => (n.Type || n.type) === filter);

  const totalPages = Math.ceil((filtered.length || 0) / PAGE_SIZE);

  const visible = filtered.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  function handleFilter(_, val) {
    if (!val) return;
    setFilter(val);
    setPage(1);
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 6 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        All Notifications
      </Typography>

      <Typography variant="body2" color="text.secondary" mb={3}>
        {filtered.length || 0} notification
        {filtered.length !== 1 ? "s" : ""}
      </Typography>

      <Box mb={3}>
        <ToggleButtonGroup
          value={filter}
          exclusive
          onChange={handleFilter}
          size="small"
        >
          <ToggleButton value="All">All</ToggleButton>
          <ToggleButton value="Placement">Placement</ToggleButton>
          <ToggleButton value="Result">Result</ToggleButton>
          <ToggleButton value="Event">Event</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {visible.length === 0 ? (
        <Alert severity="info">No notifications here.</Alert>
      ) : (
        visible.map((n) => (
          <NotificationCard
            key={n.ID || n.id}
            notification={n}
          />
        ))
      )}

      {totalPages > 1 && (
        <Box display="flex" justifyContent="center" mt={3}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(_, p) => setPage(p)}
            color="primary"
          />
        </Box>
      )}
    </Container>
  );
}

export default AllNotifications;