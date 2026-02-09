const express = require("express");
const axios = require("axios");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
app.use(express.json());

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const REPO_OWNER = "your-username";
const REPO_NAME = "your-repo-name";

// Route to trigger GitHub Action
app.post("/api/deploy", async (req, res) => {
  try {
    const response = await axios.post(
      `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/actions/workflows/deploy.yml/dispatches`,
      { ref: "main" },
      {
        headers: {
          Authorization: `Bearer ${GITHUB_TOKEN}`,
          Accept: "application/vnd.github.v3+json",
        },
      },
    );
    res.status(200).json({ message: "Deployment Pipeline Triggered!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health Check Endpoint (The "Self-Healing" logic)
app.post("/api/health-report", (req, res) => {
  const { status, url } = req.body;
  if (status === "DOWN") {
    console.log(`Alert: ${url} is down! Sending Slack Notification...`);
    // Logic for Slack/Email Webhook goes here
  }
  res.sendStatus(200);
});

app.listen(5000, () => console.log("Control Plane running on port 5000"));
