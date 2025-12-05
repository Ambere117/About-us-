import { Mail, MapPin, Phone, Clock } from 'lucide-react';

export default function About() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-[#131C26]">About Book Haven</h1>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4 text-[#2E2E4E]">Our Story</h2>
        <p className="text-gray-700 mb-4">
          Book Haven was founded with a simple mission: to create a welcoming space where readers of all ages can discover,
          explore, and fall in love with books. Our carefully curated selection spans every genre imaginable, from classic
          literature to contemporary bestsellers, graphic novels to cookbooks.
        </p>
        <p className="text-gray-700">
          We believe that every book has the power to transport, inspire, and transform. That's why our passionate staff is
          always ready to help you find your next great read.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-[#2E2E4E]">Contact Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex gap-4">
            <MapPin className="text-[#3F5461] flex-shrink-0" size={24} />
            <div>
              <h3 className="font-bold text-[#131C26] mb-2">Location</h3>
              <p className="text-gray-700">123 Main Street<br/>Your City, State 12345</p>
            </div>
          </div>

          <div className="flex gap-4">
            <Phone className="text-[#3F5461] flex-shrink-0" size={24} />
            <div>
              <h3 className="font-bold text-[#131C26] mb-2">Phone</h3>
              <p className="text-gray-700">(555) 123-4567</p>
            </div>
          </div>

          <div className="flex gap-4">
            <Mail className="text-[#3F5461] flex-shrink-0" size={24} />
            <div>
              <h3 className="font-bold text-[#131C26] mb-2">Email</h3>
              <p className="text-gray-700">hello@bookhaven.com</p>
            </div>
          </div>

          <div className="flex gap-4">
            <Clock className="text-[#3F5461] flex-shrink-0" size={24} />
            <div>
              <h3 className="font-bold text-[#131C26] mb-2">Hours</h3>
              <p className="text-gray-700">
                Monday–Friday: 9 a.m.–8 p.m.<br/>
                Saturday: 10 a.m.–6 p.m.<br/>
                Sunday: 11 a.m.–5 p.m.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FFF7EE] rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-4 text-[#2E2E4E]">Get in Touch</h2>
        <form className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-[#131C26] mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-[#131C26] mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-[#131C26] mb-2">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Your message here..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-[#742C36] hover:bg-red-900 text-white px-6 py-2 rounded font-bold transition-colors"
          >
            Send Message
          </button>
        </form>
      </section>
    </main>
  );
}
