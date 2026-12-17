
"use strict";

const config = require("./config");

const commands = {
  menu: {
    description: "Show all bot commands",
    execute: async () => `
╭━━〔 ☠ DARK DEVIL ☠ 〕━━╮
┃  PREMIUM WHATSAPP BOT
┣━━━━━━━━━━━━━━━━━━
┃ .menu
┃ .help
┃ .ping
┃ .alive
┃ .owner
┃ .runtime
┃ .sticker
┃ .about
╰━━━━━━━━━━━━━━━━━━╯
`
  },

  help: {
    description: "Show help menu",
    execute: async () => "Type .menu to see all commands."
  },

  ping: {
    description: "Check bot response",
    execute: async () => "Pong! ⚡ DARK DEVIL is active."
  },

  alive: {
    description: "Check bot status",
    execute: async () => `${config.botName} is ONLINE 🔥`
  },

  owner: {
    description: "Show owner information",
    execute: async () => `Owner: ${config.ownerName}`
  },

  runtime: {
    description: "Show bot uptime",
    execute: async () => {
      const seconds = Math.floor(process.uptime());
      const hours = Math.floor(seconds / 3600);
      const minutes = Math.floor((seconds % 3600) / 60);
      return `Uptime: ${hours}h ${minutes}m ${seconds % 60}s`;
    }
  },

  about: {
    description: "About this bot",
    execute: async () =>
      `${config.botName}\nVersion: ${config.version}`
  }
};

async function handleCommand(message) {
  const text = String(message || "").trim();

  if (!text.startsWith(config.prefix)) return null;

  const [name] = text.slice(config.prefix.length).split(/\s+/);
  const command = commands[name.toLowerCase()];

  if (!command) return "Unknown command. Type .menu";

  return command.execute();
}

module.exports = { commands, handleCommand };
