// Level 2: Secure password hashing with bcrypt
import express from "express";
import bcrypt from "bcrypt";
import pg from "pg";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json());
const saltRounds = 12;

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
  const hash = await bcrypt.hash(password, saltRounds);
  try {
    await db.query("INSERT INTO users (email, password) VALUES ($1, $2)", [email, hash]);
    res.status(201).json({ message: "Registered with bcrypt hash" });
  } catch {
    res.status(409).json({ error: "Email already exists." });
  }
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const result = await db.query("SELECT * FROM users WHERE email = $1", [email]);
  const user = result.rows[0];
  if (!user) return res.status(401).json({ error: "Invalid credentials" });
  const match = await bcrypt.compare(password, user.password);
  return match ? res.json({ message: "Authenticated" }) : res.status(401).json({ error: "Invalid credentials" });
});

app.listen(3001, () => console.log("9.2-Authentication-Lv.2-Bcrypt running on port 3001"));
