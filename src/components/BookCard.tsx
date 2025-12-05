import { Book } from '../lib/supabase';

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <article className="border border-gray-300 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
      {book.image_url && (
        <img
          src={book.image_url}
          alt={`Cover of ${book.title}`}
          className="w-full h-64 object-cover"
        />
      )}
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 text-[#131C26]">{book.title}</h3>
        {book.author && (
          <p className="text-sm text-gray-600 mb-2">by {book.author}</p>
        )}
        {book.genre && (
          <p className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded inline-block mb-3">
            {book.genre}
          </p>
        )}
        <p className="text-gray-700">{book.description}</p>
      </div>
    </article>
  );
}
