
"use strict";

module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "POST method required"
    });
  }

  const backend = process.env.BOT_BACKEND_URL;

  if (!backend) {
    return res.status(503).json({
      success: false,
      message: "Bot backend URL is not configured"
    });
  }

  try {
    const response = await fetch(
      `${backend.replace(/\/$/, "")}/api/pair`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req.body)
      }
    );

    const data = await response.json();

    return res.status(response.status).json(data);
  } catch (error) {
    return res.status(502).json({
      success: false,
      message: "Bot backend unavailable"
    });
  }
};
