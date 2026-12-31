import express from "express";
import mongoose from "mongoose";
import axios from "axios";
import dotenv from "dotenv";
import Book, { CATEGORIES, STATUSES } from "./models/Book.js";

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 3000);
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/devshelf";

const SORT_MAP = {
  recency: { dateRead: -1, updatedAt: -1, _id: -1 },
  rating: { rating: -1, title: 1 },
  title: { title: 1 },
  newest: { createdAt: -1, _id: -1 },
};

const FLASH_MESSAGES = {
  added: { type: "success", text: "Book added to your shelf." },
  updated: { type: "success", text: "Book details updated." },
  deleted: { type: "success", text: "Book removed from your shelf." },
  notfound: { type: "error", text: "The requested book could not be found." },
};

// Connect to MongoDB
mongoose
  .connect(MONGODB_URI)
  .then(() => console.log(`Connected to MongoDB: ${MONGODB_URI}`))
  .catch((err) => console.error("MongoDB connection error:", err.message));

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

// Basic security headers
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

// Build Open Library cover URL from ISBN
function getCoverUrl(isbn) {
  const clean = (isbn || "").replace(/[^0-9Xx]/g, "");
  return clean ? `https://covers.openlibrary.org/b/isbn/${clean}-L.jpg?default=false` : null;
}

// Format Date values safely for display & <input type="date">
function formatDate(value) {
  if (!value) return "";
  try {
    return new Date(value).toISOString().slice(0, 10);
  } catch {
    return "";
  }
}

// Escape user regex characters for safe case-insensitive search
function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Decorate Mongoose lean document for views
function enrichBook(doc) {
  return {
    ...doc,
    id: String(doc._id),
    coverUrl: getCoverUrl(doc.isbn),
    dateReadFormatted: formatDate(doc.dateRead),
  };
}

// Validate & normalize form input
function validateBookInput(body) {
  const title = (body.title || "").trim();
  const author = (body.author || "").trim();
  const isbn = (body.isbn || "").trim().replace(/[^0-9Xx-]/g, "");
  const category = CATEGORIES.includes(body.category) ? body.category : "Other";
  const status = STATUSES.includes(body.status) ? body.status : "Completed";
  const notes = (body.notes || "").trim();
  const dateReadRaw = (body.date_read || "").trim();

  let rating = null;
  if (body.rating !== undefined && String(body.rating).trim() !== "") {
    const parsed = Number(body.rating);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 10) {
      return { error: "Rating must be a whole number between 1 and 10." };
    }
    rating = parsed;
  }

  let dateRead = null;
  if (dateReadRaw) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateReadRaw)) {
      return { error: "Date read must be a valid YYYY-MM-DD date." };
    }
    dateRead = new Date(dateReadRaw);
  }

  if (!title || title.length > 200) {
    return { error: "Title is required and must be under 200 characters." };
  }
  if (!author || author.length > 150) {
    return { error: "Author is required and must be under 150 characters." };
  }
  if (isbn.length > 32) {
    return { error: "ISBN must be 32 characters or fewer." };
  }

  return {
    data: { title, author, isbn: isbn || null, category, status, rating, dateRead, notes },
  };
}

// Auto-lookup ISBN via Open Library Search API when left blank
async function lookupIsbnByTitle(title, author = "") {
  try {
    const res = await axios.get("https://openlibrary.org/search.json", {
      params: { title, author: author || undefined, limit: 3 },
      timeout: 5000,
    });
    const docs = res.data.docs || [];
    for (const doc of docs) {
      if (doc.isbn?.length) return doc.isbn[0];
    }
    return null;
  } catch {
    return null;
  }
}

// Health check route for Render / uptime monitoring
app.get("/health", async (req, res) => {
  const readyState = mongoose.connection.readyState; // 1 = connected
  if (readyState === 1) {
    return res.json({ status: "ok", db: "connected" });
  }
  res.status(503).json({ status: "degraded", db: "disconnected", readyState });
});

// Live Open Library search endpoint for auto-filling Add Book form
app.get("/api/lookup", async (req, res) => {
  const query = (req.query.q || "").trim();
  if (query.length < 2) return res.json({ results: [] });

  try {
    const response = await axios.get("https://openlibrary.org/search.json", {
      params: { q: query, limit: 6, fields: "title,author_name,isbn,first_publish_year" },
      timeout: 6000,
    });
    const results = (response.data.docs || []).map((doc) => ({
      title: doc.title || "",
      author: doc.author_name?.[0] || "",
      isbn: doc.isbn?.[0] || "",
      year: doc.first_publish_year || "",
    }));
    res.json({ results });
  } catch (err) {
    console.error("Open Library lookup failed:", err.message);
    res.status(502).json({ error: "Could not reach Open Library right now.", results: [] });
  }
});

// Home: Shelf listing with search, status/category filters, sorting, and stats
app.get("/", async (req, res) => {
  const sortKey = SORT_MAP[req.query.sort] ? req.query.sort : "recency";
  const statusFilter = STATUSES.includes(req.query.status) ? req.query.status : "";
  const categoryFilter = CATEGORIES.includes(req.query.category) ? req.query.category : "";
  const search = (req.query.q || "").trim();
  const flash = FLASH_MESSAGES[req.query.msg] || null;

  const filter = {};
  if (statusFilter) filter.status = statusFilter;
  if (categoryFilter) filter.category = categoryFilter;
  if (search) {
    const rx = new RegExp(escapeRegex(search), "i");
    filter.$or = [{ title: rx }, { author: rx }, { notes: rx }];
  }

  try {
    const [books, statsAgg] = await Promise.all([
      Book.find(filter).sort(SORT_MAP[sortKey]).lean(),
      Book.aggregate([
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            completed: { $sum: { $cond: [{ $eq: ["$status", "Completed"] }, 1, 0] } },
            reading: { $sum: { $cond: [{ $eq: ["$status", "Reading"] }, 1, 0] } },
            wishlist: { $sum: { $cond: [{ $eq: ["$status", "Wishlist"] }, 1, 0] } },
            avgRating: { $avg: "$rating" },
          },
        },
      ]),
    ]);

    const rawStats = statsAgg[0] || { total: 0, completed: 0, reading: 0, wishlist: 0, avgRating: null };
    const stats = {
      total: rawStats.total,
      completed: rawStats.completed,
      reading: rawStats.reading,
      wishlist: rawStats.wishlist,
      avg_rating: rawStats.avgRating !== null ? rawStats.avgRating.toFixed(1) : null,
    };

    res.render("index.ejs", {
      title: "My Shelf",
      books: books.map(enrichBook),
      stats,
      categories: CATEGORIES,
      statuses: STATUSES,
      filters: { sortKey, statusFilter, categoryFilter, search },
      flash,
      dbError: null,
    });
  } catch (err) {
    console.error("Database read error:", err.message);
    res.status(500).render("index.ejs", {
      title: "My Shelf",
      books: [],
      stats: { total: 0, completed: 0, reading: 0, wishlist: 0, avg_rating: null },
      categories: CATEGORIES,
      statuses: STATUSES,
      filters: { sortKey, statusFilter, categoryFilter, search },
      flash,
      dbError: "Database unavailable. Make sure MongoDB is running and MONGODB_URI is set in .env.",
    });
  }
});

// Add Book form
app.get("/books/new", (req, res) => {
  res.render("form.ejs", {
    title: "Add Book",
    heading: "Add a Book to DevShelf",
    formAction: "/books",
    submitLabel: "Add Book",
    book: { status: "Completed", category: "Programming" },
    categories: CATEGORIES,
    statuses: STATUSES,
    error: null,
    showLookup: true,
  });
});

// Create Book
app.post("/books", async (req, res) => {
  const { error, data } = validateBookInput(req.body);
  if (error) {
    return res.status(400).render("form.ejs", {
      title: "Add Book",
      heading: "Add a Book to DevShelf",
      formAction: "/books",
      submitLabel: "Add Book",
      book: { ...req.body, dateReadFormatted: req.body.date_read || "" },
      categories: CATEGORIES,
      statuses: STATUSES,
      error,
      showLookup: true,
    });
  }

  let isbn = data.isbn;
  if (!isbn) {
    isbn = await lookupIsbnByTitle(data.title, data.author);
  }

  try {
    await Book.create({ ...data, isbn });
    res.redirect("/?msg=added");
  } catch (err) {
    console.error("Insert error:", err.message);
    const friendly =
      err.code === 11000
        ? "A book with that title and author already exists on your shelf."
        : "Could not save the book. Please try again.";
    res.status(err.code === 11000 ? 409 : 500).render("form.ejs", {
      title: "Add Book",
      heading: "Add a Book to DevShelf",
      formAction: "/books",
      submitLabel: "Add Book",
      book: { ...req.body, dateReadFormatted: req.body.date_read || "" },
      categories: CATEGORIES,
      statuses: STATUSES,
      error: friendly,
      showLookup: true,
    });
  }
});

// View single Book details
app.get("/books/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.redirect("/?msg=notfound");

  try {
    const doc = await Book.findById(req.params.id).lean();
    if (!doc) {
      return res.status(404).render("error.ejs", {
        title: "Book Not Found",
        statusCode: 404,
        message: "We couldn't find a book with that ID on your shelf.",
      });
    }
    const book = enrichBook(doc);
    res.render("detail.ejs", {
      title: book.title,
      book,
      flash: FLASH_MESSAGES[req.query.msg] || null,
    });
  } catch (err) {
    console.error("Detail error:", err.message);
    res.status(500).render("error.ejs", {
      title: "Server Error",
      statusCode: 500,
      message: "Something went wrong loading this book.",
    });
  }
});

// Edit Book form
app.get("/books/:id/edit", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.redirect("/?msg=notfound");

  try {
    const doc = await Book.findById(req.params.id).lean();
    if (!doc) {
      return res.status(404).render("error.ejs", {
        title: "Book Not Found",
        statusCode: 404,
        message: "We couldn't find a book with that ID to edit.",
      });
    }
    const book = enrichBook(doc);
    res.render("form.ejs", {
      title: `Edit ${book.title}`,
      heading: "Edit Book",
      formAction: `/books/${book.id}/edit`,
      submitLabel: "Save Changes",
      book,
      categories: CATEGORIES,
      statuses: STATUSES,
      error: null,
      showLookup: false,
    });
  } catch (err) {
    console.error("Edit form error:", err.message);
    res.status(500).render("error.ejs", {
      title: "Server Error",
      statusCode: 500,
      message: "Could not load the edit form.",
    });
  }
});

// Update Book
app.post("/books/:id/edit", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) return res.redirect("/?msg=notfound");

  const { error, data } = validateBookInput(req.body);
  if (error) {
    return res.status(400).render("form.ejs", {
      title: "Edit Book",
      heading: "Edit Book",
      formAction: `/books/${id}/edit`,
      submitLabel: "Save Changes",
      book: { id, ...req.body, dateReadFormatted: req.body.date_read || "" },
      categories: CATEGORIES,
      statuses: STATUSES,
      error,
      showLookup: false,
    });
  }

  try {
    const updated = await Book.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.redirect("/?msg=notfound");
    res.redirect(`/books/${id}?msg=updated`);
  } catch (err) {
    console.error("Update error:", err.message);
    const friendly =
      err.code === 11000
        ? "Another book with that title and author already exists."
        : "Could not update book. Please try again.";
    res.status(err.code === 11000 ? 409 : 500).render("form.ejs", {
      title: "Edit Book",
      heading: "Edit Book",
      formAction: `/books/${id}/edit`,
      submitLabel: "Save Changes",
      book: { id, ...req.body, dateReadFormatted: req.body.date_read || "" },
      categories: CATEGORIES,
      statuses: STATUSES,
      error: friendly,
      showLookup: false,
    });
  }
});

// Delete Book
app.post("/books/:id/delete", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.redirect("/?msg=notfound");

  try {
    await Book.findByIdAndDelete(req.params.id);
    res.redirect("/?msg=deleted");
  } catch (err) {
    console.error("Delete error:", err.message);
    res.status(500).render("error.ejs", {
      title: "Server Error",
      statusCode: 500,
      message: "Could not delete this book.",
    });
  }
});

// 404 fallback
app.use((req, res) => {
  res.status(404).render("error.ejs", {
    title: "Page Not Found",
    statusCode: 404,
    message: "The page you are looking for does not exist.",
  });
});

app.listen(port, () => {
  console.log(`DevShelf running at http://localhost:${port}`);
});
