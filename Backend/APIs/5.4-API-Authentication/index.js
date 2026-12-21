import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = 3002;
const API_URL = "https://secrets-api.appbrewery.com";

app.get("/noAuth", async (req, res) => {
  try {
    const { data } = await axios.get(`${API_URL}/random`);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/basicAuth", async (req, res) => {
  try {
    const { data } = await axios.get(`${API_URL}/all?page=2`, {
      auth: {
        username: process.env.SECRETS_API_USERNAME || "",
        password: process.env.SECRETS_API_PASSWORD || "",
      },
    });
    res.json(data);
  } catch (err) {
    res.status(401).json({ error: "Configure SECRETS_API_USERNAME/PASSWORD in .env" });
  }
});

app.get("/apiKey", async (req, res) => {
  try {
    const { data } = await axios.get(`${API_URL}/filter`, {
      params: { score: 5, apiKey: process.env.SECRETS_API_KEY || "" },
    });
    res.json(data);
  } catch (err) {
    res.status(401).json({ error: "Configure SECRETS_API_KEY in .env" });
  }
});

app.get("/bearerToken", async (req, res) => {
  try {
    const { data } = await axios.get(`${API_URL}/secrets/2`, {
      headers: { Authorization: `Bearer ${process.env.SECRETS_BEARER_TOKEN || ""}` },
    });
    res.json(data);
  } catch (err) {
    res.status(401).json({ error: "Configure SECRETS_BEARER_TOKEN in .env" });
  }
});

app.listen(port, () => console.log(`5.4-API-Authentication running on http://localhost:${port}`));
