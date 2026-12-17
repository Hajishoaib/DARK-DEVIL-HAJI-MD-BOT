const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("DARK DEVIL HAJI_MD Backend Online");
});

app.get("/status", (req, res) => {
  res.json({
    status: "ONLINE",
    bot: "DARK DEVIL HAJI_MD",
    pairing: "BACKEND READY"
  });
});

app.listen(process.env.PORT || 3000, "0.0.0.0", () => {
  console.log("DARK DEVIL Backend Started");
});
"use strict";

const express = require("express");
const cors = require("cors");
const pino = require("pino");
const os = require("os");
const crypto = require("crypto");
const QRCode = require("qrcode");
const { Client, LocalAuth } = require("whatsapp-web.js");

const app = express();
const PORT = process.env.PORT || 3000;
const PASSWORD = process.env.DASHBOARD_PASSWORD;

const logger = pino({ level: "info" });

app.disable("x-powered-by");
app.use(cors());
app.use(express.json({ limit: "10kb" }));
app.use(express.static("public"));

let currentQR = null;
let botStatus = "STARTING";
let authTokens = new Set();

const client = new Client({
  authStrategy: new LocalAuth({
    clientId: "dark-devil-haji-md"
  }),
  puppeteer: {
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  }
});

client.on("qr", async (qr) => {
  currentQR = await QRCode.toDataURL(qr);
  botStatus = "SCAN QR";
  logger.info("WhatsApp QR generated");
});

client.on("authenticated", () => {
  logger.info("WhatsApp authenticated");
});

client.on("ready", () => {
  currentQR = null;
  botStatus = "ONLINE";
  logger.info("DARK DEVIL HAJI_MD connected");
});

client.on("auth_failure", (msg) => {
  botStatus = "AUTH FAILED";
  logger.error({ msg }, "Authentication failed");
});

client.on("disconnected", (reason) => {
  botStatus = "OFFLINE";
  currentQR = null;
  logger.warn({ reason }, "WhatsApp disconnected");
});

app.get("/api/status", (req, res) => {
  res.json({
    success: true,
    name: "DARK DEVIL HAJI_MD",
    status: botStatus,
    uptime: Math.floor(process.uptime()),
    platform: os.platform(),
    node: process.version
  });
});

app.post("/api/auth", (req, res) => {
  if (!PASSWORD) {
    return res.status(503).json({
      success: false,
      message: "DASHBOARD_PASSWORD not configured"
    });
  }

  if (req.body.password !== PASSWORD) {
    return res.status(401).json({
      success: false,
      message: "Incorrect password"
    });
  }

  const token = crypto.randomBytes(32).toString("hex");
  authTokens.add(token);

  res.json({ success: true, token });
});

function protect(req, res, next) {
  const token = req.headers.authorization?.replace("Bearer ", "");

  if (!token || !authTokens.has(token)) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized"
    });
  }

  next();
}

app.get("/api/qr", protect, (req, res) => {
  res.json({
    success: true,
    qr: currentQR,
    status: botStatus
  });
});

app.post("/api/logout", protect, async (req, res) => {
  try {
    await client.logout();
    currentQR = null;
    botStatus = "OFFLINE";
    res.json({ success: true, message: "Logged out" });
  } catch (error) {
    logger.error(error);
    res.status(500).json({ success: false });
  }
});

app.use("/api", (req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  logger.info(`Server running on port ${PORT}`);
});

client.initialize().catch((error) => {
  botStatus = "ERROR";
  logger.error({ error }, "WhatsApp initialization failed");
});
    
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
