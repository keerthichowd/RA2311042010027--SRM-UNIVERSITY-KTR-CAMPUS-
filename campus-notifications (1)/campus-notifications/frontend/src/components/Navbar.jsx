// components/Navbar.jsx

import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import StarIcon from "@mui/icons-material/Star";
import { useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <AppBar position="sticky">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: "bold" }}>
          🎓 Campus Notifications
        </Typography>
        <Box display="flex" gap={1}>
          <Button
            color="inherit"
            startIcon={<NotificationsIcon />}
            onClick={() => navigate("/")}
            sx={{ fontWeight: pathname === "/" ? "bold" : "normal" }}
          >
            All
          </Button>
          <Button
            color="inherit"
            startIcon={<StarIcon />}
            onClick={() => navigate("/priority")}
            sx={{ fontWeight: pathname === "/priority" ? "bold" : "normal" }}
          >
            Top Priority
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
