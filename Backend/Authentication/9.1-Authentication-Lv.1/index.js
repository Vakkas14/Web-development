// Level 1: Basic registration & login (educational baseline — NEVER store plain-text passwords in production)
import express from "express";
import pg from "pg";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json());

const db = new pg.Client({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: Number(process.env.PG_PORT || 5432),
});
await db.connect();

app.post("/register", async (req, res) => {
  const { email, password } = req.body;
  try {
    await db.query("INSERT INTO users (email, password) VALUES ($1, $2)", [email, password]);
    res.status(201).json({ message: "Registered (Lv1 demo)" });
  } catch {
    res.status(409).json({ error: "Email already exists." });
  }
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const result = await db.query("SELECT * FROM users WHERE email = $1", [email]);
  const user = result.rows[0];
  if (user && user.password === password) {
    return res.json({ message: "Authenticated" });
  }
  res.status(401).json({ error: "Invalid credentials" });
});

app.listen(3000, () => console.log("9.1-Authentication-Lv.1 running on port 3000"));
