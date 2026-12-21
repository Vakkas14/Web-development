import express from "express";
import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = 3001;
const db = new pg.Client({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: Number(process.env.PG_PORT || 5432),
});
await db.connect();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/countries", async (req, res) => {
  const result = await db.query("SELECT country_code FROM visited_countries WHERE user_id IS NULL");
  res.json({ countries: result.rows.map((r) => r.country_code), total: result.rows.length });
});

app.post("/add", async (req, res) => {
  const input = (req.body.country || "").trim();
  const lookup = await db.query(
    "SELECT country_code FROM countries WHERE LOWER(country_name) LIKE '%' || LOWER($1) || '%' LIMIT 1",
    [input]
  );
  if (lookup.rows.length === 0) return res.status(404).json({ error: "Country not found." });
  const code = lookup.rows[0].country_code;
  await db.query("INSERT INTO visited_countries (country_code) VALUES ($1)", [code]);
  res.status(201).json({ added: code });
});

app.listen(port, () => console.log(`8.3-Travel-Tracker running on http://localhost:${port}`));
