import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-[#2E2E4E] text-white">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center gap-2 mb-6">
          <BookOpen size={32} />
          <h1 className="text-3xl font-bold">Book Haven</h1>
        </div>
        <nav className="flex gap-6">
          <Link to="/" className="text-[#FFF7EE] hover:underline font-semibold">
            Home
          </Link>
          <Link to="/gallery" className="text-[#FFF7EE] hover:underline font-semibold">
            Gallery
          </Link>
          <Link to="/about" className="text-[#FFF7EE] hover:underline font-semibold">
            About / Contact
          </Link>
          <Link to="/bookclubs" className="text-[#FFF7EE] hover:underline font-semibold">
            Book Clubs
          </Link>
        </nav>
      </div>
    </header>
  );
}
