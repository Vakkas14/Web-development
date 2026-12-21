// Levels 3–6: Sessions, Cookies, Environment Variables, Local & Google OAuth + Submit Secret
import express from "express";
import session from "express-session";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import GoogleStrategy from "passport-google-oauth2";
import bcrypt from "bcrypt";
import pg from "pg";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const saltRounds = 12;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    secret: process.env.SESSION_SECRET || "dev-only-change-me",
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax", maxAge: 1000 * 60 * 60 * 24 },
  })
);
app.use(passport.initialize());
app.use(passport.session());

const db = new pg.Client({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: Number(process.env.PG_PORT || 5432),
});
await db.connect();

passport.use(
  new LocalStrategy({ usernameField: "email" }, async (email, password, cb) => {
    try {
      const result = await db.query("SELECT * FROM users WHERE email = $1", [email]);
      const user = result.rows[0];
      if (!user) return cb(null, false);
      const valid = await bcrypt.compare(password, user.password);
      return valid ? cb(null, user) : cb(null, false);
    } catch (err) {
      return cb(err);
    }
  })
);

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: "http://localhost:3003/auth/google/secrets",
      },
      async (accessToken, refreshToken, profile, cb) => {
        try {
          const email = profile.email;
          const existing = await db.query("SELECT * FROM users WHERE email = $1", [email]);
          if (existing.rows.length > 0) return cb(null, existing.rows[0]);
          const created = await db.query(
            "INSERT INTO users (email, password) VALUES ($1, $2) RETURNING *",
            [email, "google-oauth"]
          );
          return cb(null, created.rows[0]);
        } catch (err) {
          return cb(err);
        }
      }
    )
  );
}

passport.serializeUser((user, cb) => cb(null, user.id));
passport.deserializeUser(async (id, cb) => {
  try {
    const result = await db.query("SELECT id, email, secret FROM users WHERE id = $1", [id]);
    cb(null, result.rows[0] || false);
  } catch (err) {
    cb(err);
  }
});

app.get("/auth/google", passport.authenticate("google", { scope: ["profile", "email"] }));
app.get(
  "/auth/google/secrets",
  passport.authenticate("google", { successRedirect: "/secrets", failureRedirect: "/login" })
);

app.post("/register", async (req, res) => {
  const { email, password } = req.body;
  const hash = await bcrypt.hash(password, saltRounds);
  const created = await db.query(
    "INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email",
    [email, hash]
  );
  req.login(created.rows[0], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ user: created.rows[0] });
  });
});

app.post("/login", passport.authenticate("local"), (req, res) => {
  res.json({ message: "Logged in", user: { id: req.user.id, email: req.user.email } });
});

app.get("/secrets", (req, res) => {
  if (!req.isAuthenticated()) return res.status(401).json({ error: "Login required" });
  res.json({ email: req.user.email, secret: req.user.secret || "You haven't submitted a secret yet." });
});

app.post("/submit", async (req, res) => {
  if (!req.isAuthenticated()) return res.status(401).json({ error: "Login required" });
  await db.query("UPDATE users SET secret = $1 WHERE id = $2", [req.body.secret, req.user.id]);
  res.json({ message: "Secret saved!" });
});

app.post("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.json({ message: "Logged out" });
  });
});

app.listen(3003, () => console.log("9.6-Secrets-Project running on http://localhost:3003"));
