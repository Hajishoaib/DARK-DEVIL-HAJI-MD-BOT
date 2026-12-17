
"use strict";

const { handleCommand } = require("./commands");

async function registerEvents(sock) {
  sock.ev.on("messages.upsert", async ({ messages, type }) => {
    if (type !== "notify") return;

    for (const message of messages) {
      try {
        if (!message.message || message.key.fromMe) continue;

        const jid = message.key.remoteJid;
        if (!jid || jid.endsWith("@g.us")) continue;

        const content =
          message.message.conversation ||
          message.message.extendedTextMessage?.text ||
          "";

        const response = await handleCommand(content);

        if (response) {
          await sock.sendMessage(jid, { text: response }, {
            quoted: message
          });
        }
      } catch (error) {
        console.error("Command error:", error.message);
      }
    }
  });

  console.log("DARK DEVIL command events registered.");
}

module.exports = registerEvents;
