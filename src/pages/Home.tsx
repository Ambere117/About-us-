import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase, Book } from '../lib/supabase';
import BookCard from '../components/BookCard';

export default function Home() {
  const [featuredBooks, setFeaturedBooks] = useState<Book[]>([]);

  useEffect(() => {
    fetchFeaturedBooks();
  }, []);

  const fetchFeaturedBooks = async () => {
    const { data, error } = await supabase
      .from('books')
      .select('*')
      .limit(3);

    if (error) {
      console.error('Error fetching books:', error);
      return;
    }

    setFeaturedBooks(data || []);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <section className="bg-[#3F5461] text-[#FFF7EE] rounded-lg p-8 mb-12">
        <h1 className="text-4xl font-bold mb-4">Welcome to Book Haven</h1>
        <p className="text-lg mb-6">
          Book Haven Bookstore is your local destination for novels, magazines, and reading essentials.
          Our goal is to create an inviting space where every reader can discover their next favorite story.
        </p>
        <Link
          to="/gallery"
          className="inline-block bg-[#742C36] hover:bg-red-900 text-white px-6 py-2 rounded font-bold transition-colors"
        >
          Browse Featured Titles
        </Link>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 text-[#131C26]">Why Readers Love Book Haven</h2>
        <p className="text-gray-700 text-lg">
          From fantasy epics to thought-provoking non-fiction, Book Haven offers a carefully curated selection for all ages.
          Our friendly staff loves to recommend new authors and hidden gems.
        </p>
      </section>

      <section>
        <h2 className="text-3xl font-bold mb-8 text-[#131C26]">Featured Books</h2>
        {featuredBooks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No books available yet.</p>
        )}
      </section>
    </main>
  );
}
