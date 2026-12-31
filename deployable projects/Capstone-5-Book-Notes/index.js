import express from "express";
import pg from "pg";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

const db = new pg.Client({
  user: process.env.PG_USER || "postgres",
  host: process.env.PG_HOST || "localhost",
  database: process.env.PG_DATABASE || "book_notes",
  password: process.env.PG_PASSWORD || "",
  port: Number(process.env.PG_PORT || 5432),
});

db.connect().catch((err) => {
  console.error("PostgreSQL connection error:", err.message);
});

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

const sortMap = {
  rating: "rating DESC NULLS LAST, id DESC",
  recency: "date_read DESC NULLS LAST, id DESC",
  title: "title ASC",
};

// Build Open Library cover URL from ISBN
function getCoverUrl(isbn) {
  const clean = (isbn || "").replace(/[^0-9Xx]/g, "");
  return clean ? `https://covers.openlibrary.org/b/isbn/${clean}-M.jpg` : null;
}

// Optional helper to verify/lookup ISBN via Open Library Search API
async function lookupIsbnByTitle(title) {
  try {
    const res = await axios.get("https://openlibrary.org/search.json", {
      params: { title, limit: 1 },
      timeout: 5000,
    });
    const doc = res.data.docs?.[0];
    return doc?.isbn?.[0] || null;
  } catch {
    return null;
  }
}

app.get("/", async (req, res) => {
  const sortKey = sortMap[req.query.sort] ? req.query.sort : "recency";
  try {
    const result = await db.query(`SELECT * FROM books ORDER BY ${sortMap[sortKey]}`);
    const books = result.rows.map((book) => ({
      ...book,
      coverUrl: getCoverUrl(book.isbn),
    }));
    res.render("index.ejs", { books, sortKey, error: null });
  } catch (err) {
    console.error("Database read error:", err.message);
    res.status(500).render("index.ejs", {
      books: [],
      sortKey,
      error: "Database unavailable. Configure .env and run schema.sql first.",
    });
  }
});

app.post("/books", async (req, res) => {
  const title = (req.body.title || "").trim();
  const author = (req.body.author || "").trim();
  let isbn = (req.body.isbn || "").trim();
  const rating = req.body.rating ? Number(req.body.rating) : null;
  const dateRead = req.body.date_read || null;
  const notes = (req.body.notes || "").trim();

  if (!title || !author) return res.redirect("/");
  if (!isbn) {
    isbn = (await lookupIsbnByTitle(title)) || "";
  }

  try {
    await db.query(
      "INSERT INTO books (title, author, isbn, rating, date_read, notes) VALUES ($1, $2, $3, $4, $5, $6)",
      [title, author, isbn || null, rating, dateRead, notes]
    );
    res.redirect("/");
  } catch (err) {
    console.error("Insert error:", err.message);
    res.status(500).send("Could not save book.");
  }
});

app.post("/books/:id/edit", async (req, res) => {
  const id = Number(req.params.id);
  const { title, author, isbn, rating, date_read, notes } = req.body;
  try {
    await db.query(
      "UPDATE books SET title=$1, author=$2, isbn=$3, rating=$4, date_read=$5, notes=$6 WHERE id=$7",
      [title.trim(), author.trim(), isbn?.trim() || null, rating ? Number(rating) : null, date_read || null, notes?.trim() || "", id]
    );
    res.redirect("/");
  } catch (err) {
    console.error("Update error:", err.message);
    res.status(500).send("Could not update book.");
  }
});

app.post("/books/:id/delete", async (req, res) => {
  try {
    await db.query("DELETE FROM books WHERE id=$1", [Number(req.params.id)]);
    res.redirect("/");
  } catch (err) {
    console.error("Delete error:", err.message);
    res.status(500).send("Could not delete book.");
  }
});

app.listen(port, () => {
  console.log(`Book Notes running at http://localhost:${port}`);
});
