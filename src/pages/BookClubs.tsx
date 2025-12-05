import { Users, Calendar, BookMarked } from 'lucide-react';

const clubs = [
  {
    id: 1,
    name: 'Mystery Readers Circle',
    description: 'For those who love puzzles, twists, and unexpected endings. Join us as we unravel the greatest mysteries in literature.',
    schedule: 'First Wednesday of each month at 6 p.m.',
    members: 24,
  },
  {
    id: 2,
    name: 'Fantasy & Sci-Fi Club',
    description: 'Explore epic worlds, magic systems, and futuristic universes. Perfect for fans of world-building and adventure.',
    schedule: 'Every other Saturday at 2 p.m.',
    members: 19,
  },
  {
    id: 3,
    name: 'Literary Classics Society',
    description: 'Dive deep into the timeless works that shaped literature. We discuss characters, themes, and historical context.',
    schedule: 'Second Thursday of each month at 7 p.m.',
    members: 17,
  },
  {
    id: 4,
    name: 'Non-Fiction Explorers',
    description: 'From memoirs to true crime to self-help, we celebrate the stories and knowledge found in non-fiction works.',
    schedule: 'Third Tuesday of each month at 6:30 p.m.',
    members: 21,
  },
  {
    id: 5,
    name: 'Young Adult Book Lovers',
    description: 'A vibrant community for YA enthusiasts. Whether it\'s fantasy, romance, or contemporary, we celebrate YA literature.',
    schedule: 'Every Saturday at 4 p.m.',
    members: 32,
  },
  {
    id: 6,
    name: 'Poetry & Short Stories',
    description: 'For readers who appreciate the beauty of concise storytelling and poetic expression. Share your favorite works.',
    schedule: 'Fourth Friday of each month at 5 p.m.',
    members: 14,
  },
];

export default function BookClubs() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-4 text-[#131C26]">Book Clubs</h1>
      <p className="text-gray-700 text-lg mb-12">
        Join one of our vibrant book clubs and connect with fellow readers who share your passion for books.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {clubs.map((club) => (
          <div key={club.id} className="border border-gray-300 rounded-lg p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-2xl font-bold text-[#2E2E4E] mb-3">{club.name}</h2>
            <p className="text-gray-700 mb-4">{club.description}</p>

            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar size={18} className="text-[#3F5461]" />
                <span>{club.schedule}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Users size={18} className="text-[#3F5461]" />
                <span>{club.members} active members</span>
              </div>
            </div>

            <button className="w-full bg-[#3F5461] hover:bg-blue-800 text-white py-2 rounded font-semibold transition-colors">
              Join Club
            </button>
          </div>
        ))}
      </div>

      <section className="mt-12 bg-[#FFF7EE] rounded-lg p-8">
        <div className="flex gap-4 mb-4">
          <BookMarked className="text-[#742C36]" size={28} />
          <h2 className="text-2xl font-bold text-[#2E2E4E]">Starting Your Own Club?</h2>
        </div>
        <p className="text-gray-700 mb-4">
          We'd love to help you start a new book club! Whether you have a specific genre, theme, or reading style in mind,
          we can help you connect with other readers who share your interests.
        </p>
        <button className="bg-[#742C36] hover:bg-red-900 text-white px-6 py-2 rounded font-bold transition-colors">
          Contact Us to Start a Club
        </button>
      </section>
    </main>
  );
}
