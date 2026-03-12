import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/navbar';
import { Clock, MapPin, Users, Wine } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
        <Image
          src="/hero.jpg"
          alt="Restaurant interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-light tracking-widest mb-6">
            THE LIGHTHOUSE
          </h1>
          <p className="text-xl md:text-2xl font-light mb-8 max-w-2xl mx-auto">
            Experience Exquisite Cuisine in an Elegant Atmosphere
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/reservation"
              className="px-8 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-md font-medium transition-colors"
            >
              Reserve a Table
            </Link>
            <Link
              href="/menu"
              className="px-8 py-3 bg-white text-amber-900 hover:bg-gray-100 rounded-md font-medium transition-colors"
            >
              View Menu
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-light text-center mb-12 text-amber-900">
            Welcome to Excellence
          </h2>
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            At The Lighthouse, we believe that dining is an art form. Our chef-curated menu
            combines the finest seasonal ingredients with innovative techniques to create
            unforgettable culinary experiences. Each dish is a masterpiece, carefully plated
            and served with exceptional service.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Nestled in a sophisticated setting with warm ambient lighting and elegant décor,
            our restaurant is the perfect destination for special occasions, business dinners,
            or simply an evening of gastronomic pleasure.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-light text-center mb-16 text-amber-900">
            Why Choose Us
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Wine,
                title: 'Premium Selection',
                description: 'Curated wines and beverages from around the world',
              },
              {
                icon: Users,
                title: 'Private Events',
                description: 'Perfect for weddings, celebrations, and corporate functions',
              },
              {
                icon: Clock,
                title: 'Availability',
                description: 'Open daily with flexible reservation options',
              },
              {
                icon: MapPin,
                title: 'Prime Location',
                description: 'Located in the heart of the city with easy access',
              },
            ].map((feature, i) => {
              const IconComponent = feature.icon;
              return (
                <div key={i} className="text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="p-4 bg-amber-100 rounded-full">
                      <IconComponent className="w-8 h-8 text-amber-700" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-amber-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 md:py-24 px-4 bg-amber-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-light mb-6">Ready for an Unforgettable Experience?</h2>
          <p className="text-lg mb-8 opacity-90">
            Reserve your table now and indulge in culinary excellence
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/reservation"
              className="px-8 py-3 bg-white text-amber-900 hover:bg-gray-100 rounded-md font-medium transition-colors"
            >
              Book Now
            </Link>
            <a
              href="https://wa.me/1234567890?text=Hello%20The%20Lighthouse%2C%20I%20would%20like%20to%20order"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md font-medium transition-colors"
            >
              Order via WhatsApp
            </a>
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
