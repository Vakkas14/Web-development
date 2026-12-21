import express from "express";
import axios from "axios";

const app = express();
const port = 3001;
const API_URL = "https://bored-api.appbrewery.com";

app.use(express.urlencoded({ extended: true }));

app.get("/", async (req, res) => {
  try {
    const { data } = await axios.get(`${API_URL}/random`);
    res.json({ mode: "random", data });
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

app.post("/", async (req, res) => {
  try {
    const { type, participants } = req.body;
    const { data } = await axios.get(`${API_URL}/filter`, { params: { type, participants } });
    const pick = Array.isArray(data) ? data[Math.floor(Math.random() * data.length)] : data;
    res.json({ mode: "filtered", data: pick });
  } catch (err) {
    res.status(404).json({ error: "No activities that match your criteria." });
  }
});

app.listen(port, () => console.log(`5.3-Axios running on http://localhost:${port}`));
