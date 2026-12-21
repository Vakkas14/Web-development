import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = 3003;
const API_URL = "https://secrets-api.appbrewery.com";
const authConfig = () => ({
  headers: { Authorization: `Bearer ${process.env.SECRETS_BEARER_TOKEN || ""}` },
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/get-secret", async (req, res) => {
  try {
    const { data } = await axios.get(`${API_URL}/secrets/${req.body.id}`, authConfig());
    res.json(data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { error: err.message });
  }
});

app.post("/post-secret", async (req, res) => {
  try {
    const { data } = await axios.post(`${API_URL}/secrets`, req.body, authConfig());
    res.status(201).json(data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { error: err.message });
  }
});

app.post("/put-secret", async (req, res) => {
  try {
    const { data } = await axios.put(`${API_URL}/secrets/${req.body.id}`, req.body, authConfig());
    res.json(data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { error: err.message });
  }
});

app.post("/patch-secret", async (req, res) => {
  try {
    const { data } = await axios.patch(`${API_URL}/secrets/${req.body.id}`, req.body, authConfig());
    res.json(data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { error: err.message });
  }
});

app.post("/delete-secret", async (req, res) => {
  try {
    const { data } = await axios.delete(`${API_URL}/secrets/${req.body.id}`, authConfig());
    res.json(data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { error: err.message });
  }
});

app.listen(port, () => console.log(`5.5-REST-APIs running on http://localhost:${port}`));
