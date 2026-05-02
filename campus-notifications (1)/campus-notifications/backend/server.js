// server.js
//
// Main entry point. Starts Express and gets a token before
// accepting any requests. Simple as that.

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { Log, requestLogger } = require("./middleware/logger");
const { getToken } = require("./services/auth");
const notifRoutes = require("./routes/notifications");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.use("/notifications", notifRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// catch unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

// catch any unhandled errors
app.use((err, req, res, next) => {
  Log("backend", "error", "server", err.message);
  res.status(500).json({ message: "Something went wrong." });
});

async function start() {
  try {
    // get token first — if this fails, we shouldn't start the server
    await getToken();

    app.listen(PORT, () => {
      Log("backend", "info", "server", `Server running at http://localhost:${PORT}`);
    });
  } catch (err) {
    Log("backend", "fatal", "server", `Startup failed: ${err.message}`);
    process.exit(1);
  }
}

start();
