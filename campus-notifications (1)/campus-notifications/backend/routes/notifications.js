// routes/notifications.js

const express = require("express");
const router = express.Router();
const { getAll, getTop } = require("../controllers/notifications");

router.get("/", getAll);
router.get("/top", getTop);

module.exports = router;
