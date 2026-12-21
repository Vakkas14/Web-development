import express from "express";
import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = 3000;
const db = new pg.Client({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: Number(process.env.PG_PORT || 5432),
});
await db.connect();

let quiz = (await db.query("SELECT country, capital FROM capitals")).rows;
let totalCorrect = 0;
let currentQuestion = quiz[0] || { country: "France", capital: "Paris" };

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
  totalCorrect = 0;
  currentQuestion = quiz[Math.floor(Math.random() * quiz.length)];
  res.json({ question: currentQuestion.country, totalScore: totalCorrect });
});

app.post("/submit", (req, res) => {
  const answer = (req.body.answer || "").trim().toLowerCase();
  const isCorrect = answer === currentQuestion.capital.toLowerCase();
  if (isCorrect) totalCorrect++;
  currentQuestion = quiz[Math.floor(Math.random() * quiz.length)];
  res.json({ wasCorrect: isCorrect, totalScore: totalCorrect, nextQuestion: currentQuestion.country });
});

app.listen(port, () => console.log(`8.2-World-Capital-Quiz running on http://localhost:${port}`));
