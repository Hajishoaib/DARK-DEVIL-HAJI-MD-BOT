
"use strict";

const express = require("express");
const cors = require("cors");
const pino = require("pino");
const os = require("os");

const app = express();
const PORT = process.env.PORT || 3000;
const logger = pino({ level: process.env.LOG_LEVEL || "info" });

app.disable("x-powered-by");
app.use(cors());
app.use(express.json({ limit: "10kb" }));

app.get("/", (req, res) => {
  res.json({
    success: true,
    name: "DARK DEVIL HAJI_MD",
    description: "Premium WhatsApp Bot API",
    status: "ONLINE",
    version: "1.0.0"
  });
});

app.get("/api/status", (req, res) => {
  res.json({
    success: true,
    bot: "DARK DEVIL HAJI_MD",
    status: "ONLINE",
    uptime: Math.floor(process.uptime()),
    platform: os.platform(),
    node: process.version,
    pairing: "NOT_CONFIGURED"
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found"
  });
});

app.use((err, req, res, next) => {
  logger.error({ err }, "API Error");
  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  logger.info(`DARK DEVIL HAJI_MD running on port ${PORT}`);
});
