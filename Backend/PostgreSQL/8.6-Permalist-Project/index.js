import express from "express";
import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = 3003;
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

app.get("/items", async (req, res) => {
  const result = await db.query("SELECT * FROM items ORDER BY id ASC");
  res.json(result.rows);
});

app.post("/items", async (req, res) => {
  const result = await db.query("INSERT INTO items (title) VALUES ($1) RETURNING *", [req.body.title]);
  res.status(201).json(result.rows[0]);
});

app.patch("/items/:id", async (req, res) => {
  const result = await db.query(
    "UPDATE items SET title = $1 WHERE id = $2 RETURNING *",
    [req.body.title, Number(req.params.id)]
  );
  if (result.rows.length === 0) return res.status(404).json({ error: "Item not found" });
  res.json(result.rows[0]);
});

app.delete("/items/:id", async (req, res) => {
  await db.query("DELETE FROM items WHERE id = $1", [Number(req.params.id)]);
  res.sendStatus(200);
});

app.listen(port, () => console.log(`8.6-Permalist-Project running on http://localhost:${port}`));
