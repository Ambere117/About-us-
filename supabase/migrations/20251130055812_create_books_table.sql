/*
  # Create books table for Book Haven Bookstore

  1. New Tables
    - `books`
      - `id` (uuid, primary key)
      - `title` (text, required)
      - `description` (text)
      - `image_url` (text)
      - `genre` (text)
      - `author` (text)
      - `created_at` (timestamp)
  
  2. Security
    - Enable RLS on `books` table
    - Add public read policy for all users
*/

CREATE TABLE IF NOT EXISTS books (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  image_url text,
  genre text,
  author text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE books ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read books"
  ON books
  FOR SELECT
  TO public
  USING (true);
