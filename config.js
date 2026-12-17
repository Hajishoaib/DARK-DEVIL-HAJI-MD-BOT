
"use strict";

module.exports = {
  botName: "DARK DEVIL HAJI_MD",
  ownerName: "HAJI SHOAB MD",
  prefix: ".",
  version: "1.0.0",

  ownerNumber: process.env.OWNER_NUMBER || "",
  sessionPath: process.env.SESSION_PATH || "/app/sessions",

  messages: {
    connecting: "Connecting to WhatsApp...",
    connected: "WhatsApp Connected Successfully!",
    disconnected: "WhatsApp Disconnected!"
  }
};
