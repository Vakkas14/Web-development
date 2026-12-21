import express from "express";
import axios from "axios";

const app = express();
const port = 3004;

app.get("/", async (req, res) => {
  try {
    const { data } = await axios.get("https://secrets-api.appbrewery.com/random");
    res.json({ secret: data.secret, username: data.username });
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

app.listen(port, () => console.log(`5.6-Secrets-Project running on http://localhost:${port}`));
