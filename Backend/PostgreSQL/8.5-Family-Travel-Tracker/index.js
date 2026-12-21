import express from "express";
import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = 3002;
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

app.get("/users/:id/countries", async (req, res) => {
  const result = await db.query(
    `SELECT u.name, u.color, vc.country_code
     FROM users u
     LEFT JOIN visited_countries vc ON vc.user_id = u.id
     WHERE u.id = $1`,
    [Number(req.params.id)]
  );
  res.json(result.rows);
});

app.post("/users", async (req, res) => {
  const { name, color } = req.body;
  const result = await db.query(
    "INSERT INTO users (name, color) VALUES ($1, $2) RETURNING *",
    [name, color]
  );
  res.status(201).json(result.rows[0]);
});

app.post("/users/:id/countries", async (req, res) => {
  const lookup = await db.query(
    "SELECT country_code FROM countries WHERE LOWER(country_name) LIKE '%' || LOWER($1) || '%' LIMIT 1",
    [(req.body.country || "").trim()]
  );
  if (lookup.rows.length === 0) return res.status(404).json({ error: "Country not found." });
  const code = lookup.rows[0].country_code;
  await db.query(
    "INSERT INTO visited_countries (country_code, user_id) VALUES ($1, $2) ON CONFLICT DO NOTHING",
    [code, Number(req.params.id)]
  );
  res.status(201).json({ added: code, userId: Number(req.params.id) });
});

app.listen(port, () => console.log(`8.5-Family-Travel-Tracker running on http://localhost:${port}`));
