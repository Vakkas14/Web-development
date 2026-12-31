# DevShelf — Book & Learning Notes Tracker

A full-stack personal reading and learning notes tracker built with **Node.js**, **Express.js**, **EJS**, **MongoDB (`mongoose`)**, and the **Open Library API** — deploy-ready and configured for both local **MongoDB Compass** and **MongoDB Atlas**.

## Features

- **Full CRUD Management:** Add, view, edit, and delete books with ratings (`1–10`), read dates, categories, reading status (`Completed`, `Reading`, `Wishlist`), and long-form notes.
- **Open Library API Integration:** Live book search on the Add Book page to auto-fill **Title**, **Author**, and **ISBN**, plus automatic cover fetching with graceful fallback cards when a cover is unavailable.
- **Dashboard Stats:** Live overview cards for total books, completed, currently reading, wishlist, and average rating (MongoDB Aggregation Pipeline).
- **Search, Filter & Sort:** Search across title, author, and notes; filter by reading status and category; sort by recently read, highest rated, title (`A–Z`), or recently added.
- **Validation & UX Polish:** Server-side validation, flash status alerts, delete confirmation prompts, responsive mobile-first layout, security headers, and styled `404`/`500` error pages.
- **Cloud-Ready:** Supports `MONGODB_URI` for both local MongoDB and MongoDB Atlas, includes a `/health` check endpoint, and a `render.yaml` blueprint.

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js `>=18` (ES Modules) |
| Server | Express.js 4 |
| Views | EJS templates with shared partials |
| Database | MongoDB (`mongoose` ODM) |
| External API | Open Library Search & Covers API (`axios`) |
| Styling & Client JS | Vanilla CSS3 & ES6+ JS |

## Project Structure

```text
Capstone-5-Book-Notes/
├── index.js                # Express server, Mongoose connection, routes, validation
├── seed.js                 # Idempotent script to seed 4 sample books into MongoDB
├── models/
│   └── Book.js             # Mongoose schema, validation & indexes
├── render.yaml             # Render deployment blueprint
├── package.json            # Dependencies & scripts (start, dev, seed, check)
├── .env.example            # Environment variable template
├── public/
│   ├── styles.css          # Responsive design system
│   └── app.js              # Open Library live lookup, fallbacks, alerts, confirm dialogs
└── views/
    ├── partials/
    │   ├── header.ejs      # Shared navbar & document head
    │   └── footer.ejs      # Shared footer & script include
    ├── index.ejs           # Shelf dashboard, stats, filters, card grid
    ├── form.ejs            # Add & Edit book form (with live search on Add)
    ├── detail.ejs          # Full book notes reading view
    └── error.ejs           # Styled 404 / 500 error page
```

## MongoDB Schema (`books` collection in `devshelf` DB)

| Field | Type | Constraints / Notes |
|---|---|---|
| `_id` | `ObjectId` | Auto primary key |
| `title` | `String` | Required, max 200 |
| `author` | `String` | Required, max 150 |
| `isbn` | `String` | Optional; auto-looked up if blank |
| `category` | `String` | Enum (default `'Programming'`) |
| `status` | `String` | `'Completed'`, `'Reading'`, or `'Wishlist'` |
| `rating` | `Number` | Optional, `1`–`10` |
| `dateRead` | `Date` | Optional |
| `notes` | `String` | Personal takeaways/summary |
| `createdAt` / `updatedAt` | `Date` | Managed automatically (`timestamps: true`) |

## Run Locally (with MongoDB & Compass)

1. Make sure your local **MongoDB** service is running (`mongodb://127.0.0.1:27017`).
2. Copy `.env.example` to `.env` (already preconfigured with `MONGODB_URI=mongodb://127.0.0.1:27017/devshelf`).
3. Install dependencies, seed the database, and start the server:
   ```bash
   npm install
   npm run seed
   npm start
   ```
4. Open **`http://localhost:3000`** in your browser and inspect the **`devshelf` → `books`** collection in **MongoDB Compass**.

## Deploy Live (Free Tier — Render + MongoDB Atlas)

1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas) and copy your `mongodb+srv://...` connection string (ending in `/devshelf?retryWrites=true&w=majority`).
2. On [Render](https://render.com/), create a **New Web Service** connected to your GitHub repo:
   - **Root Directory:** `deployable projects/Capstone-5-Book-Notes`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/health`
3. Add Environment Variables:
   - `NODE_ENV` = `production`
   - `MONGODB_URI` = *(your Atlas connection string)*
4. Deploy!
