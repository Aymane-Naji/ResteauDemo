'use client';

import Image from 'next/image';
import Navbar from '@/components/navbar';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const menuData = {
  appetizers: [
    {
      name: 'Seared Scallops',
      description: 'Pan-seared diver scallops with butternut squash purée and sage oil',
      price: 18,
      image: '/dish1.jpg',
    },
    {
      name: 'Oyster Selection',
      description: 'Freshly shucked oysters from our finest suppliers, served with mignonette',
      price: 16,
      image: '/dish2.jpg',
    },
    {
      name: 'Truffle Carpaccio',
      description: 'Thinly sliced beef carpaccio with shaved parmesan and truffle oil',
      price: 20,
      image: '/dish3.jpg',
    },
    {
      name: 'Foie Gras Terrine',
      description: 'House-made foie gras terrine with brioche and fig compote',
      price: 22,
      image: '/dish1.jpg',
    },
  ],
  entrees: [
    {
      name: 'Pan-Seared Salmon',
      description: 'Wild-caught salmon with seasonal vegetables and beurre blanc',
      price: 38,
      image: '/dish1.jpg',
    },
    {
      name: 'Wagyu Beef Ribeye',
      description: 'Premium Japanese A5 Wagyu, perfectly seared and finished with truffle butter',
      price: 65,
      image: '/dish2.jpg',
    },
    {
      name: 'Truffle Pasta',
      description: 'Fresh tagliatelle with porcini mushrooms, truffles, and parmesan cream',
      price: 32,
      image: '/dish3.jpg',
    },
    {
      name: 'Roasted Duck Breast',
      description: 'Perfectly roasted duck with cherry gastrique and root vegetable purée',
      price: 42,
      image: '/dish1.jpg',
    },
    {
      name: 'Sea Bass en Croûte',
      description: 'Whole sea bass baked in salt crust, served with lemon beurre blanc',
      price: 44,
      image: '/dish2.jpg',
    },
  ],
  desserts: [
    {
      name: 'Chocolate Soufflé',
      description: 'Light and airy dark chocolate soufflé with raspberry coulis',
      price: 14,
      image: '/dish3.jpg',
    },
    {
      name: 'Crème Brûlée',
      description: 'Classic vanilla bean crème brûlée with caramelized sugar top',
      price: 12,
      image: '/dish1.jpg',
    },
    {
      name: 'Lemon Tart',
      description: 'Silky lemon custard tart with meringue and fresh berries',
      price: 13,
      image: '/dish2.jpg',
    },
    {
      name: 'Cheese Selection',
      description: 'Curated selection of artisanal cheeses with honeycomb and nuts',
      price: 18,
      image: '/dish3.jpg',
    },
  ],
};

type MenuCategory = 'appetizers' | 'entrees' | 'desserts';

export default function MenuPage() {
  const [expandedCategory, setExpandedCategory] = useState<MenuCategory>('entrees');
  const [cartCount, setCartCount] = useState(0);

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <section className="pt-28 pb-16 px-4 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-light text-amber-900 mb-6">Our Menu</h1>
          <p className="text-xl text-gray-700 mb-4">
            Discover our carefully curated selection of fine dining dishes
          </p>
          <p className="text-gray-600">
            Each dish is prepared fresh daily using the finest ingredients
          </p>
        </div>
      </section>

      {/* Menu Sections */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto space-y-6">
          {Object.entries(menuData).map(([category, items]) => (
            <div key={category} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() =>
                  setExpandedCategory(expandedCategory === (category as MenuCategory) ? null : (category as MenuCategory))
                }
                className="w-full flex items-center justify-between p-6 bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <h2 className="text-2xl font-semibold text-amber-900 capitalize">{category}</h2>
                <ChevronDown
                  className={`transition-transform ${
                    expandedCategory === category ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {expandedCategory === category && (
                <div className="p-6 space-y-8">
                  {items.map((item, idx) => (
                    <div key={idx} className="flex gap-6 pb-8 border-b border-gray-200 last:border-b-0 last:pb-0">
                      <div className="flex-shrink-0 w-32 h-32 relative rounded-lg overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.name}</h3>
                        <p className="text-gray-600 mb-4">{item.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-2xl font-light text-amber-700">${item.price}</span>
                          <button
                            onClick={addToCart}
                            className="px-4 py-2 bg-amber-600 text-white rounded-md hover:bg-amber-700 transition-colors"
                          >
                            Add to Order
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Order Summary */}
      {cartCount > 0 && (
        <div className="fixed bottom-6 right-6 bg-emerald-600 text-white p-4 rounded-lg shadow-lg">
          <p className="font-semibold">{cartCount} items in order</p>
          <a
            href="https://wa.me/1234567890?text=I%20would%20like%20to%20order%20from%20The%20Lighthouse"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block px-4 py-2 bg-white text-emerald-600 rounded hover:bg-gray-100 text-center font-medium transition-colors"
          >
            Order Now
          </a>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4 mt-16">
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
