import express from "express";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

// In-memory store (resets when server restarts, per Capstone 3 requirements)
let nextId = 3;
let posts = [
  {
    id: 1,
    title: "Welcome to My Full-Stack Blog",
    author: "Bootcamp Developer",
    content: "This blog application is built with Node.js, Express, and EJS. You can create, view, edit, and delete posts seamlessly.",
    createdAt: new Date().toLocaleDateString("en-US", { dateStyle: "medium" }),
  },
  {
    id: 2,
    title: "What I Learned Building Backend APIs",
    author: "Bootcamp Developer",
    content: "Routing, middleware, templating with EJS partials, and clean RESTful design make server-side web apps straightforward to maintain.",
    createdAt: new Date().toLocaleDateString("en-US", { dateStyle: "medium" }),
  },
];

app.get("/", (req, res) => {
  res.render("index.ejs", { posts });
});

app.get("/new", (req, res) => {
  res.render("form.ejs", { post: null, formAction: "/posts", heading: "Create New Post" });
});

app.post("/posts", (req, res) => {
  const title = (req.body.title || "").trim();
  const author = (req.body.author || "Anonymous").trim();
  const content = (req.body.content || "").trim();

  if (!title || !content) {
    return res.status(400).render("form.ejs", {
      post: { title, author, content },
      formAction: "/posts",
      heading: "Create New Post",
      error: "Title and content are required.",
    });
  }

  posts.unshift({
    id: nextId++,
    title,
    author,
    content,
    createdAt: new Date().toLocaleDateString("en-US", { dateStyle: "medium" }),
  });

  res.redirect("/");
});

app.get("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).send("Post not found");
  res.render("post.ejs", { post });
});

app.get("/posts/:id/edit", (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).send("Post not found");
  res.render("form.ejs", {
    post,
    formAction: `/posts/${post.id}/update`,
    heading: "Edit Post",
  });
});

app.post("/posts/:id/update", (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).send("Post not found");

  const title = (req.body.title || "").trim();
  const author = (req.body.author || "Anonymous").trim();
  const content = (req.body.content || "").trim();

  if (!title || !content) {
    return res.status(400).render("form.ejs", {
      post: { ...post, title, author, content },
      formAction: `/posts/${post.id}/update`,
      heading: "Edit Post",
      error: "Title and content are required.",
    });
  }

  post.title = title;
  post.author = author;
  post.content = content;
  res.redirect(`/posts/${post.id}`);
});

app.post("/posts/:id/delete", (req, res) => {
  const id = Number(req.params.id);
  posts = posts.filter((p) => p.id !== id);
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Blog Web App running at http://localhost:${port}`);
});
