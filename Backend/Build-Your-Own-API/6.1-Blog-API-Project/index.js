import express from "express";

const app = express();
const port = 4000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let posts = [
  {
    id: 1,
    title: "The Rise of Decentralized Finance",
    content: "Decentralized Finance (DeFi) is an emerging financial technology based on secure distributed ledgers.",
    author: "Alex Thompson",
    date: "2026-08-01T10:00:00Z",
  },
  {
    id: 2,
    title: "Building Clean RESTful APIs",
    content: "Use proper HTTP verbs, predictable resource URLs, validation, and accurate status codes.",
    author: "Mia Williams",
    date: "2026-08-05T14:30:00Z",
  },
];
let lastId = 2;

app.get("/posts", (req, res) => res.json(posts));

app.get("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ message: "Post not found" });
  res.json(post);
});

app.post("/posts", (req, res) => {
  const post = {
    id: ++lastId,
    title: req.body.title,
    content: req.body.content,
    author: req.body.author,
    date: new Date().toISOString(),
  };
  posts.push(post);
  res.status(201).json(post);
});

app.patch("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ message: "Post not found" });
  if (req.body.title) post.title = req.body.title;
  if (req.body.content) post.content = req.body.content;
  if (req.body.author) post.author = req.body.author;
  res.json(post);
});

app.delete("/posts/:id", (req, res) => {
  const idx = posts.findIndex((p) => p.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ message: "Post not found" });
  posts.splice(idx, 1);
  res.json({ message: "Post deleted" });
});

app.listen(port, () => console.log(`6.1-Blog-API running on http://localhost:${port}`));
