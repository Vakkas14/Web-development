-- Section 33 PostgreSQL Schema for Quiz, Travel Tracker, Family Travel Tracker, and Permalist

CREATE TABLE IF NOT EXISTS capitals (
  id SERIAL PRIMARY KEY,
  country VARCHAR(80) NOT NULL,
  capital VARCHAR(80) NOT NULL
);

INSERT INTO capitals (country, capital) VALUES
  ('France', 'Paris'),
  ('Japan', 'Tokyo'),
  ('India', 'New Delhi'),
  ('Brazil', 'Brasilia'),
  ('Canada', 'Ottawa')
ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS countries (
  id SERIAL PRIMARY KEY,
  country_code CHAR(2) UNIQUE NOT NULL,
  country_name VARCHAR(100) NOT NULL
);

INSERT INTO countries (country_code, country_name) VALUES
  ('FR', 'France'), ('JP', 'Japan'), ('IN', 'India'), ('US', 'United States'), ('GB', 'United Kingdom')
ON CONFLICT (country_code) DO NOTHING;

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(40) UNIQUE NOT NULL,
  color VARCHAR(20) NOT NULL
);

CREATE TABLE IF NOT EXISTS visited_countries (
  id SERIAL PRIMARY KEY,
  country_code CHAR(2) NOT NULL,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE (country_code, user_id)
);

CREATE TABLE IF NOT EXISTS items (
  id SERIAL PRIMARY KEY,
  title VARCHAR(120) NOT NULL
);

INSERT INTO items (title) VALUES ('Review SQL JOINs'), ('Finish Permalist CRUD') ON CONFLICT DO NOTHING;
