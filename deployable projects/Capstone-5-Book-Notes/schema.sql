CREATE TABLE IF NOT EXISTS books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  author VARCHAR(150) NOT NULL,
  isbn VARCHAR(32),
  rating INTEGER CHECK (rating >= 1 AND rating <= 10),
  date_read DATE,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO books (title, author, isbn, rating, date_read, notes)
VALUES
  ('Atomic Habits', 'James Clear', '9780735211292', 9, '2026-08-12', 'Small consistent improvements compound into remarkable results.'),
  ('Deep Work', 'Cal Newport', '9781455586691', 8, '2026-09-03', 'Focused uninterrupted blocks produce far better engineering output.')
ON CONFLICT DO NOTHING;
