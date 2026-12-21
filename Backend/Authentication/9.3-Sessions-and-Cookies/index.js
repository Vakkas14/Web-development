// Level 3: Sessions & Cookies with express-session + passport-local (in-memory demo store)
import express from "express";
import session from "express-session";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcrypt";

const app = express();
const users = [];

app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET || "dev-session-secret",
    resave: false,
    saveUninitialized: false,
  })
);
app.use(passport.initialize());
app.use(passport.session());

passport.use(
  new LocalStrategy({ usernameField: "email" }, async (email, password, cb) => {
    const user = users.find((u) => u.email === email);
    if (!user) return cb(null, false);
    const valid = await bcrypt.compare(password, user.passwordHash);
    return valid ? cb(null, user) : cb(null, false);
  })
);

passport.serializeUser((user, cb) => cb(null, user.email));
passport.deserializeUser((email, cb) => cb(null, users.find((u) => u.email === email) || false));

app.post("/register", async (req, res) => {
  const { email, password } = req.body;
  if (users.some((u) => u.email === email)) return res.status(409).json({ error: "User exists" });
  const passwordHash = await bcrypt.hash(password, 10);
  const user = { email, passwordHash };
  users.push(user);
  req.login(user, (err) => (err ? res.status(500).json({ error: err.message }) : res.status(201).json({ email })));
});

app.post("/login", passport.authenticate("local"), (req, res) => {
  res.json({ message: "Session started", email: req.user.email });
});

app.get("/me", (req, res) => {
  if (!req.isAuthenticated()) return res.status(401).json({ error: "Not logged in" });
  res.json({ email: req.user.email });
});

app.listen(3002, () => console.log("9.3-Sessions-and-Cookies running on http://localhost:3002"));
