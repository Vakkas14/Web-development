# The Complete Full-Stack Web Development Bootcamp

Organized assignments, coding exercises, Boss Level Challenges, Backend tasks, Capstone Projects, and React apps from **The Complete Full-Stack Web Development Bootcamp** (Dr. Angela Yu, Udemy — **386/386 items completed**).

## Repository Structure

### 1. Frontend (`Frontend/`)
- **HTML (`Frontend/HTML/`):** Sections 2–4 assignments & solutions (`2.1`–`4.3`), notes, and reference material.
- **CSS (`Frontend/CSS/`):** Sections 5–11 assignments & solutions (`5.1`–`11.3`), Flexbox, Grid, Bootstrap, TinDog Project.
- **JavaScript (`Frontend/JavaScript/`):**
  - Fundamentals, Intermediate JS, Functions, Objects, DOM, Advanced JS & DOM, jQuery, notes & roadmaps.
  - All 7 Udemy Coding Exercises:
    - `Exercises/variable_exercise.js` (Variable Swap)
    - `Exercises/life_in_weeks.js` (Life in Weeks)
    - `Exercises/IBM_calculator.js` (BMI Calculator)
    - `intermediate javascript/BMI calculator advanced (IF/intermediate_BMIcal.js` (BMI Advanced)
    - `intermediate javascript/Excerise/leap_year.js` (Leap Year)
    - `intermediate javascript/Excerise/lunch.js` (Who's Buying Lunch?)
    - `intermediate javascript/Excerise/fabonacci.js` (Fibonacci Generator)
  - Additional challenges: `Exercises/99_bottles.js`, `Exercises/fizzbuzz.js`, and verification script `Exercises/test_all_exercises.js`.
- **Interactive Projects (`Frontend/Projects/`):**
  - `Dicee-Game/` — Boss Level Challenge 1 (HTML/CSS/JS)
  - `Drum-Kit/` — Section 18 Drum Kit (synthesized with Web Audio API)
  - `Simon-Game/` — Boss Level Challenge 2 (HTML/CSS/JS + Web Audio API)

### 2. Backend (`Backend/`)
- **Node.js (`Backend/Node-js/`):** `2.1 Using Node`, `2.2 Native Modules`, `2.3 NPM`, `2.4 QR Code Project`.
- **Express.js (`Backend/Express-js/`):** `3.1 Express Server`, `3.2 HTTP Requests`, `3.3 Postman`, `3.4 Middleware` (`index1`–`index4` completed), `3.5 Secrets Project` (completed).
- **EJS (`Backend/EJS/`):** `4.0 EJS`, `4.1 EJS Tags`, `4.2 Passing Data`, `4.3 EJS Partials`, `4.4 Band Generator Project` (all starter files completed).
- **APIs (`Backend/APIs/`):** `5.2-JSON`, `5.3-Axios`, `5.4-API-Authentication`, `5.5-REST-APIs`, `5.6-Secrets-Project`.
- **Build Your Own API (`Backend/Build-Your-Own-API/`):** `6.0-DIY-API` (Jokes REST API), `6.1-Blog-API-Project`.
- **PostgreSQL (`Backend/PostgreSQL/`):** `schema.sql` + `8.2-World-Capital-Quiz`, `8.3-Travel-Tracker`, `8.5-Family-Travel-Tracker`, `8.6-Permalist-Project`.
- **Authentication & Security (`Backend/Authentication/`):** `schema.sql` + `9.1-Authentication-Lv.1`, `9.2-Authentication-Lv.2-Bcrypt`, `9.3-Sessions-and-Cookies`, `9.6-Secrets-Project` (Sessions, dotenv, Passport Local & Google OAuth).

### 3. Capstone Projects (`Capstone-Projects/`)
1. `Capstone-1-Online-Resume/` — HTML-only multi-page resume (`index.html`, `hobbies.html`, `contact.html`)
2. `Capstone-2-Personal-Site/` — Responsive HTML & CSS personal portfolio site
3. `Capstone-3-Blog-Web-App/` — Node.js, Express & EJS in-memory CRUD blog app
4. `Capstone-4-Public-API-App/` — Express, Axios & EJS live JokeAPI Explorer
5. `Capstone-5-Book-Notes/` — Full-stack Book Notes tracker (Express, EJS, PostgreSQL, Open Library Covers API)

### 4. React.js (`React/`)
- `Keeper-App/` — Complete React + Vite Keeper note-taking application (Parts 1–3 & Styling)

## Running Projects
- **Static HTML/CSS/JS projects:** Open `index.html` in a browser.
- **JS coding exercise tests:** `node Frontend/JavaScript/Exercises/test_all_exercises.js`
- **Node/Express/EJS/API/Capstone apps:** `cd <project-folder> && npm install && npm start` (copy `.env.example` to `.env` where present).
- **PostgreSQL apps:** Run the folder's `schema.sql` against your local database first.
- **React Keeper App:** `cd React/Keeper-App && npm install && npm run dev`
