import express from "express";

const app = express();
const port = 3000;
const masterKey = process.env.API_MASTER_KEY || "change-me-in-env";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let jokes = [
  { id: 1, jokeText: "Why don't scientists trust atoms? Because they make up everything.", jokeType: "Science" },
  { id: 2, jokeText: "Why did the developer go broke? Because he used up all his cache.", jokeType: "Tech" },
  { id: 3, jokeText: "I told my computer I needed a break, and it said no problem—I'll go to sleep.", jokeType: "Tech" },
  { id: 4, jokeText: "Parallel lines have so much in common. It's a shame they'll never meet.", jokeType: "Puns" },
];
let nextId = jokes.length + 1;

app.get("/random", (req, res) => {
  res.json(jokes[Math.floor(Math.random() * jokes.length)]);
});

app.get("/jokes/:id", (req, res) => {
  const joke = jokes.find((j) => j.id === Number(req.params.id));
  if (!joke) return res.status(404).json({ error: "Joke not found" });
  res.json(joke);
});

app.get("/filter", (req, res) => {
  const type = req.query.type || "";
  res.json(jokes.filter((j) => j.jokeType.toLowerCase() === type.toLowerCase()));
});

app.post("/jokes", (req, res) => {
  const newJoke = {
    id: nextId++,
    jokeText: req.body.text,
    jokeType: req.body.type,
  };
  jokes.push(newJoke);
  res.status(201).json(newJoke);
});

app.put("/jokes/:id", (req, res) => {
  const idx = jokes.findIndex((j) => j.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Joke not found" });
  jokes[idx] = { id: Number(req.params.id), jokeText: req.body.text, jokeType: req.body.type };
  res.json(jokes[idx]);
});

app.patch("/jokes/:id", (req, res) => {
  const joke = jokes.find((j) => j.id === Number(req.params.id));
  if (!joke) return res.status(404).json({ error: "Joke not found" });
  if (req.body.text) joke.jokeText = req.body.text;
  if (req.body.type) joke.jokeType = req.body.type;
  res.json(joke);
});

app.delete("/jokes/:id", (req, res) => {
  const idx = jokes.findIndex((j) => j.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Joke not found" });
  jokes.splice(idx, 1);
  res.sendStatus(200);
});

app.delete("/all", (req, res) => {
  if (req.query.key !== masterKey) {
    return res.status(403).json({ error: "You are not authorized to perform this action." });
  }
  jokes = [];
  res.sendStatus(200);
});

app.listen(port, () => console.log(`6.0-DIY-API listening on http://localhost:${port}`));
