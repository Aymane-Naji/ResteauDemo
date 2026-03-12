import Image from 'next/image';
import Navbar from '@/components/navbar';

const galleryImages = [
  {
    src: '/hero.jpg',
    alt: 'Elegant dining room',
    title: 'Dining Ambiance',
    description: 'Our sophisticated dining room with warm lighting',
  },
  {
    src: '/gallery1.jpg',
    alt: 'Restaurant bar',
    title: 'Premium Bar',
    description: 'Curated selection of wines and spirits',
  },
  {
    src: '/dish1.jpg',
    alt: 'Pan-seared salmon',
    title: 'Chef Specials',
    description: 'Beautifully plated signature dishes',
  },
  {
    src: '/gallery2.jpg',
    alt: 'Table settings',
    title: 'Fine Dining Details',
    description: 'Elegant table settings and service',
  },
  {
    src: '/dish2.jpg',
    alt: 'Wagyu beef',
    title: 'Premium Proteins',
    description: 'Premium cuts sourced from around the world',
  },
  {
    src: '/dish3.jpg',
    alt: 'Truffle pasta',
    title: 'Culinary Artistry',
    description: 'Creative preparations with finest ingredients',
  },
];

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <section className="pt-28 pb-12 px-4 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-light text-amber-900 mb-6">Gallery</h1>
          <p className="text-xl text-gray-700">
            Discover the elegance and beauty of The Lighthouse
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryImages.map((image, idx) => (
              <div
                key={idx}
                className="group cursor-pointer overflow-hidden rounded-lg bg-gray-100 h-80 relative"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-white text-xl font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 mb-2">
                    {image.title}
                  </h3>
                  <p className="text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {image.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 px-4 bg-amber-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-light mb-6">Experience the Elegance</h2>
          <p className="text-lg mb-8 opacity-90">
            From our beautifully designed interior to our exquisite dishes, every detail is
            crafted to provide an unforgettable dining experience
          </p>
          <a
            href="/reservation"
            className="inline-block px-8 py-3 bg-white text-amber-900 hover:bg-gray-100 rounded-md font-medium transition-colors"
          >
            Reserve Your Table
          </a>
        </div>
      </section>

      {/* About the Space */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-light text-amber-900 mb-8 text-center">Our Space</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-amber-900 mb-4">Intimate Elegance</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                The Lighthouse features a thoughtfully designed dining space that combines
                contemporary elegance with warm, inviting ambiance. Our intimate setting is
                perfect for romantic dinners, special celebrations, and important business
                meetings.
              </p>
              <p className="text-gray-700 leading-relaxed">
                With carefully curated artwork, soft golden lighting, and impeccable service,
                we create an environment where every moment becomes memorable.
              </p>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src="/hero.jpg"
                alt="Restaurant interior"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '120+', label: 'Menu Items' },
              { number: '5-Star', label: 'Guest Rating' },
              { number: '300+', label: 'Capacity' },
              { number: '4 Years', label: 'Excellence' },
            ].map((stat, idx) => (
              <div key={idx}>
                <h3 className="text-3xl md:text-4xl font-light text-amber-900 mb-2">
                  {stat.number}
                </h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-white font-semibold mb-4">The Lighthouse</h3>
              <p className="text-sm">Fine dining excellence since 2020</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Hours</h4>
              <p className="text-sm">Lunch: 12:00 PM - 2:30 PM</p>
              <p className="text-sm">Dinner: 6:00 PM - 11:00 PM</p>
              <p className="text-sm">Closed Mondays</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <p className="text-sm">+1 (555) 123-4567</p>
              <p className="text-sm">info@thelighthouse.com</p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm">
            <p>&copy; 2024 The Lighthouse Restaurant. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
