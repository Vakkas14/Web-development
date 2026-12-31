import dotenv from "dotenv";
import mongoose from "mongoose";
import Book from "./models/Book.js";

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/devshelf";

const sampleBooks = [
  {
    title: "Atomic Habits",
    author: "James Clear",
    isbn: "9780735211292",
    category: "Self-Help",
    status: "Completed",
    rating: 9,
    dateRead: new Date("2026-08-12"),
    notes:
      "Small consistent improvements compound into remarkable results. Focus on systems rather than just goals: make good habits obvious, attractive, easy, and satisfying.",
  },
  {
    title: "Deep Work",
    author: "Cal Newport",
    isbn: "9781455586691",
    category: "Productivity",
    status: "Completed",
    rating: 8,
    dateRead: new Date("2026-09-03"),
    notes:
      "Focused uninterrupted blocks produce far better engineering output. Schedule deep work sessions, eliminate context switching, and treat attention as a scarce resource.",
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    isbn: "9780132350884",
    category: "Programming",
    status: "Reading",
    rating: 9,
    dateRead: null,
    notes:
      "Writing readable names, small single-responsibility functions, and clear error handling saves far more time during maintenance than clever shortcuts.",
  },
  {
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    isbn: "9781449373320",
    category: "Programming",
    status: "Wishlist",
    rating: null,
    dateRead: null,
    notes:
      "Next deep dive after completing the full-stack bootcamp — covering reliability, scalability, replication, and database internals.",
  },
  {
    title: "The Pragmatic Programmer",
    author: "David Thomas",
    isbn: "9780135957059",
    category: "Programming",
    status: "Completed",
    rating: 10,
    dateRead: new Date("2026-07-19"),
    notes:
      "Practical habits for career longevity: DRY, orthogonality, tracer bullets, automating repetitive tasks, and taking ownership of your code.",
  },
  {
    title: "Eloquent JavaScript",
    author: "Marijn Haverbeke",
    isbn: "9781718504103",
    category: "Programming",
    status: "Completed",
    rating: 8,
    dateRead: new Date("2026-05-22"),
    notes:
      "Strong foundation in closures, higher-order functions, async/await, and how the browser DOM actually behaves under the hood.",
  },
  {
    title: "You Don't Know JS Yet",
    author: "Kyle Simpson",
    isbn: "9781091210099",
    category: "Programming",
    status: "Reading",
    rating: 9,
    dateRead: null,
    notes:
      "Clears up core JS concepts like scope, hoisting, prototypes, and coercion instead of guessing why weird bugs happen.",
  },
  {
    title: "Don't Make Me Think",
    author: "Steve Krug",
    isbn: "9780321965516",
    category: "Design",
    status: "Completed",
    rating: 9,
    dateRead: new Date("2026-06-14"),
    notes:
      "Good UI should be self-evident. Users scan pages rather than reading every word — keep navigation clear, cut needless clutter, and test usability early.",
  },
  {
    title: "Refactoring UI",
    author: "Adam Wathan",
    isbn: "9780999079003",
    category: "Design",
    status: "Reading",
    rating: 9,
    dateRead: null,
    notes:
      "Tactical design guide for developers: start with spacing and hierarchy, limit color palettes, and soften shadows for cleaner web apps.",
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    isbn: "9780857197689",
    category: "Business",
    status: "Completed",
    rating: 9,
    dateRead: new Date("2026-04-10"),
    notes:
      "Doing well with money depends more on behavior and patience than raw math. Margin of safety and long-term compounding matter most.",
  },
  {
    title: "Zero to One",
    author: "Peter Thiel",
    isbn: "9780804139298",
    category: "Business",
    status: "Completed",
    rating: 7,
    dateRead: new Date("2026-03-08"),
    notes:
      "Notes on building differentiated startups instead of copying existing competitors, focusing on solving a clear problem 10x better.",
  },
  {
    title: "Make It Stick",
    author: "Peter C. Brown",
    isbn: "9780674729018",
    category: "Productivity",
    status: "Completed",
    rating: 8,
    dateRead: new Date("2026-02-27"),
    notes:
      "Active recall, spaced repetition, and interleaving beat passive rereading every time when learning programming concepts.",
  },
  {
    title: "Sapiens",
    author: "Yuval Noah Harari",
    isbn: "9780062316097",
    category: "Science",
    status: "Completed",
    rating: 8,
    dateRead: new Date("2026-01-30"),
    notes:
      "Big-picture look at how shared stories, cooperation, and scientific revolutions shaped modern human society.",
  },
  {
    title: "The Martian",
    author: "Andy Weir",
    isbn: "9780553418026",
    category: "Fiction",
    status: "Completed",
    rating: 9,
    dateRead: new Date("2026-10-05"),
    notes:
      "Fun sci-fi survival story driven by step-by-step problem solving — great reminder to break huge problems into one small fix at a time.",
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    isbn: "9780062315007",
    category: "Fiction",
    status: "Wishlist",
    rating: null,
    dateRead: null,
    notes: "Recommended quick read about persistence and pursuing long-term goals.",
  },
  {
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    isbn: "9780553380163",
    category: "Science",
    status: "Wishlist",
    rating: null,
    dateRead: null,
    notes: "Classic accessible introduction to cosmology, black holes, and the nature of time.",
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log(`Connected to MongoDB: ${MONGODB_URI}`);

    let inserted = 0;
    for (const book of sampleBooks) {
      const existing = await Book.findOne({
        title: book.title,
        author: book.author,
      }).collation({ locale: "en", strength: 2 });

      if (!existing) {
        await Book.create(book);
        inserted++;
      }
    }

    const total = await Book.countDocuments();
    console.log(`Seed complete. Added ${inserted} new book(s). Total books in collection: ${total}.`);
  } catch (err) {
    console.error("Seed failed:", err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
