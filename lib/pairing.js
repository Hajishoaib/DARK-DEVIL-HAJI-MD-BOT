
"use strict";

const path = require("path");
const pino = require("pino");

const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason
} = require("@whiskeysockets/baileys");

const registerEvents = require("../events");
const config = require("../config");

const logger = pino({ level: "silent" });
const sessions = new Map();

const SESSION_DIR =
  process.env.SESSION_PATH || "/app/sessions";

function normalizePhone(phone) {
  const number = String(phone || "").replace(/\D/g, "");

  if (!/^[1-9]\d{9,14}$/.test(number)) {
    throw new Error("Enter a valid phone number with country code.");
  }

  return number;
}

async function createPairingSession(phone) {
  const number = normalizePhone(phone);

  if (sessions.has(number)) {
    throw new Error("A pairing session is already active for this number.");
  }

  const authFolder = path.join(SESSION_DIR, number);
  const { state, saveCreds } =
    await useMultiFileAuthState(authFolder);

  const sock = makeWASocket({
    auth: state,
    logger,
    printQRInTerminal: false,
    browser: ["DARK DEVIL HAJI_MD", "Chrome", "1.0.0"],
    markOnlineOnConnect: false
  });

  sessions.set(number, sock);

  sock.ev.on("creds.update", saveCreds);

  sock.ev.on("connection.update", ({ connection, lastDisconnect }) => {
    if (connection === "open") {
      console.log(`[CONNECTED] ${number}`);
    }

    if (connection === "close") {
      sessions.delete(number);

      const statusCode =
        lastDisconnect?.error?.output?.statusCode;

      if (statusCode !== DisconnectReason.loggedOut) {
        console.log(`[RECONNECT REQUIRED] ${number}`);
      } else {
        console.log(`[LOGGED OUT] ${number}`);
      }
    }
  });

  await registerEvents(sock);

  try {
    const code = await sock.requestPairingCode(number);
    return code;
  } catch (error) {
    sessions.delete(number);
    try {
      sock.end(undefined);
    } catch (_) {}
    throw error;
  }
}

module.exports = {
  createPairingSession,
  sessions
};
