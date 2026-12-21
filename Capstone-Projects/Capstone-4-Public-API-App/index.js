import express from "express";
import axios from "axios";

const app = express();
const port = process.env.PORT || 3000;
const JOKE_API_BASE = "https://v2.jokeapi.dev/joke";

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

const categories = ["Any", "Programming", "Misc", "Pun", "Spooky", "Christmas"];

// Home page: fetches a safe-mode joke from JokeAPI via Axios
app.get("/", async (req, res) => {
  const category = categories.includes(req.query.category) ? req.query.category : "Programming";
  const search = (req.query.contains || "").trim();

  try {
    const params = { "safe-mode": "" };
    if (search) params.contains = search;

    const response = await axios.get(`${JOKE_API_BASE}/${category}`, {
      params,
      timeout: 8000,
    });

    if (response.data.error) {
      return res.render("index.ejs", {
        categories,
        selectedCategory: category,
        search,
        joke: null,
        error: response.data.message || "No matching joke found. Try a different keyword or category.",
      });
    }

    res.render("index.ejs", {
      categories,
      selectedCategory: category,
      search,
      joke: response.data,
      error: null,
    });
  } catch (err) {
    console.error("Failed to fetch joke:", err.message);
    res.status(502).render("index.ejs", {
      categories,
      selectedCategory: category,
      search,
      joke: null,
      error: "Could not reach JokeAPI right now. Check your internet connection and try again.",
    });
  }
});

app.listen(port, () => {
  console.log(`Public API App running at http://localhost:${port}`);
});
