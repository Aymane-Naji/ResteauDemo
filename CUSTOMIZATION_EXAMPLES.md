# Customization Examples - The Lighthouse Restaurant Website

Copy and paste these examples to customize your website quickly.

## 1. Update Restaurant Name

Replace "The Lighthouse" with your restaurant name in these key files:

### In `app/layout.tsx`
```typescript
export const metadata: Metadata = {
  title: 'Your Restaurant Name - Fine Dining Restaurant',
  description: 'Experience exquisite cuisine at Your Restaurant Name',
  // ... rest of metadata
}
```

### In `components/navbar.tsx`
```typescript
<div className="text-2xl font-light text-amber-900 tracking-widest">
  YOUR RESTAURANT NAME
</div>
```

### In `app/page.tsx` (Home)
```typescript
<h1 className="text-5xl md:text-7xl font-light tracking-widest mb-6">
  YOUR RESTAURANT NAME
</h1>
```

### In `app/menu/page.tsx`
```typescript
<h1 className="text-5xl md:text-6xl font-light text-amber-900 mb-6">
  Our Menu
</h1>
<p className="text-xl text-gray-700 mb-4">
  Discover our carefully curated selection at Your Restaurant Name
</p>
```

## 2. Update WhatsApp Number

Replace all instances of `1234567890` with your WhatsApp business number.

### Format: `https://wa.me/YOURNUMBER`

**Examples:**
```typescript
// US Number
https://wa.me/12025551234

// International Number (with +)
https://wa.me/+447911123456

// From navbar.tsx
<a
  href="https://wa.me/12025551234?text=Hello%20Your%20Restaurant"
  target="_blank"
  rel="noopener noreferrer"
  className="px-6 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-colors"
>
  Order Now
</a>
```

## 3. Add Your Menu Items

### In `app/menu/page.tsx`

**Current Structure:**
```typescript
const menuData = {
  appetizers: [
    {
      name: 'Seared Scallops',
      description: 'Pan-seared diver scallops with butternut squash purée and sage oil',
      price: 18,
      image: '/dish1.jpg',
    },
  ],
  // ...
}
```

**Add New Item:**
```typescript
const menuData = {
  appetizers: [
    // ... existing items ...
    {
      name: 'Your Appetizer Name',
      description: 'Detailed description of your dish',
      price: 20,
      image: '/your-image.jpg',
    },
  ],
  entrees: [
    {
      name: 'Your Signature Dish',
      description: 'Describe how it\'s prepared and what makes it special',
      price: 45,
      image: '/your-dish.jpg',
    },
  ],
  desserts: [
    {
      name: 'Your Dessert',
      description: 'Delicious dessert description',
      price: 14,
      image: '/your-dessert.jpg',
    },
  ],
};
```

## 4. Update Contact Information

### In `app/layout.tsx` and all page footers:

```typescript
// Phone
<p className="text-sm">+1 (555) 123-4567</p>
// Change to:
<p className="text-sm">+1 (YOUR) PHONE-NUMBER</p>

// Email
<p className="text-sm">info@thelighthouse.com</p>
// Change to:
<p className="text-sm">your-email@yoursite.com</p>

// Hours
<p className="text-sm">Lunch: 12:00 PM - 2:30 PM</p>
<p className="text-sm">Dinner: 6:00 PM - 11:00 PM</p>
// Change to your hours...
```

### In `app/contact/page.tsx` - Contact Info Cards:

```typescript
{
  icon: MapPin,
  title: 'Address',
  content: '123 Your Restaurant Street\nYour City\nYour State 12345',
},
{
  icon: Phone,
  title: 'Phone',
  content: '+1 (555) 123-4567\n+1 (555) 123-4568',
},
{
  icon: Mail,
  title: 'Email',
  content: 'your-email@yourrestaurant.com\nreservations@yourrestaurant.com',
},
```

## 5. Add Google Maps

### In `app/contact/page.tsx`

1. Go to Google Maps and find your location
2. Click "Share" → "Embed a map"
3. Copy the embed code
4. Replace the iframe:

```typescript
<iframe
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE_HERE"
  width="100%"
  height="100%"
  style={{ border: 0 }}
  allowFullScreen={true}
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
></iframe>
```

**Get Your Embed Code:**
1. Visit https://maps.google.com
2. Search for your restaurant
3. Click "Share" (share icon)
4. Click "Embed a map" tab
5. Copy the `src` URL from the iframe
6. Use in the code above

## 6. Change Color Theme

### In `app/globals.css`

**Current Colors (Gold/Amber):**
```css
:root {
  --primary: oklch(0.35 0.15 40);         /* Gold */
  --background: oklch(0.98 0.01 290);     /* Off-white */
  --foreground: oklch(0.15 0.01 290);     /* Dark brown */
  --accent: oklch(0.65 0.12 35);          /* Warm accent */
}
```

**Alternative Colors:**

**Blue & White (Modern)**
```css
:root {
  --primary: oklch(0.35 0.15 250);        /* Blue */
  --background: oklch(0.98 0.01 290);     /* White */
  --foreground: oklch(0.15 0.01 290);     /* Dark */
  --accent: oklch(0.65 0.12 260);         /* Light blue */
}
```

**Green & Cream (Natural)**
```css
:root {
  --primary: oklch(0.35 0.15 140);        /* Green */
  --background: oklch(0.98 0.01 90);      /* Cream */
  --foreground: oklch(0.15 0.01 140);     /* Dark green */
  --accent: oklch(0.65 0.12 150);         /* Light green */
}
```

**Burgundy & Beige (Luxury)**
```css
:root {
  --primary: oklch(0.35 0.15 15);         /* Burgundy */
  --background: oklch(0.98 0.01 40);      /* Beige */
  --foreground: oklch(0.15 0.01 15);      /* Dark burgundy */
  --accent: oklch(0.65 0.12 25);          /* Warm accent */
}
```

## 7. Update Business Hours

### In all page footers and `app/reservation/page.tsx`:

```typescript
// Current:
<p className="text-sm">Lunch: 12:00 PM - 2:30 PM</p>
<p className="text-sm">Dinner: 6:00 PM - 11:00 PM</p>
<p className="text-sm">Closed Mondays</p>

// Change to your hours:
<p className="text-sm">Lunch: 11:30 AM - 2:00 PM</p>
<p className="text-sm">Dinner: 5:00 PM - 10:00 PM</p>
<p className="text-sm">Closed Tuesdays</p>
```

### In `app/reservation/page.tsx` - Available Times:

```typescript
<select
  id="time"
  name="time"
  value={formData.time}
  onChange={handleChange}
  className={...}
>
  <option value="">Select a time</option>
  <option value="12:00">12:00 PM</option>
  <option value="12:30">12:30 PM</option>
  {/* Add your available times */}
  <option value="11:30">11:30 AM</option>
  <option value="12:00">12:00 PM</option>
  <option value="17:00">5:00 PM</option>
  {/* etc */}
</select>
```

## 8. Customize Hero Section

### In `app/page.tsx`

```typescript
// Update text:
<h1 className="text-5xl md:text-7xl font-light tracking-widest mb-6">
  WELCOME TO YOUR RESTAURANT
</h1>
<p className="text-xl md:text-2xl font-light mb-8 max-w-2xl mx-auto">
  Your restaurant's unique value proposition
</p>

// Update button text:
<Link
  href="/reservation"
  className="px-8 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-md font-medium transition-colors"
>
  Book Your Table
</Link>
<Link
  href="/menu"
  className="px-8 py-3 bg-white text-amber-900 hover:bg-gray-100 rounded-md font-medium transition-colors"
>
  Browse Menu
</Link>
```

## 9. Change Button Colors

### Update Emerald/Green Buttons

**Current (Emerald):**
```typescript
className="bg-emerald-600 hover:bg-emerald-700"
```

**Change to:**
```typescript
// Gold
className="bg-amber-600 hover:bg-amber-700"

// Blue
className="bg-blue-600 hover:bg-blue-700"

// Green
className="bg-green-600 hover:bg-green-700"

// Slate
className="bg-slate-600 hover:bg-slate-700"
```

## 10. Add Social Media Links

### In footers (any page):

```typescript
// Add after contact info:
<div className="text-white font-semibold mb-4">Follow Us</div>
<div className="flex gap-4">
  <a href="https://facebook.com/yourpage" target="_blank" rel="noopener noreferrer">
    Facebook
  </a>
  <a href="https://instagram.com/yourpage" target="_blank" rel="noopener noreferrer">
    Instagram
  </a>
  <a href="https://twitter.com/yourpage" target="_blank" rel="noopener noreferrer">
    Twitter
  </a>
</div>
```

## 11. Update Reservation Form Validation

### In `app/reservation/page.tsx`

**Change minimum guests:**
```typescript
// Current:
if (formData.guests < 1 || formData.guests > 12) {
  newErrors.guests = 'Number of guests must be between 1 and 12';
}

// Change to:
if (formData.guests < 1 || formData.guests > 20) {
  newErrors.guests = 'Number of guests must be between 1 and 20';
}
```

**Update reservation message template:**
```typescript
const message = `Reservation Request:\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nDate: ${formData.date}\nTime: ${formData.time}\nGuests: ${formData.guests}\n${formData.specialRequests ? `Special Requests: ${formData.specialRequests}` : ''}`;
```

## 12. Update Gallery Images

### In `app/gallery/page.tsx`

```typescript
const galleryImages = [
  {
    src: '/your-image1.jpg',
    alt: 'Your image description',
    title: 'Image Title',
    description: 'Image description',
  },
  {
    src: '/your-image2.jpg',
    alt: 'Your image description',
    title: 'Another Title',
    description: 'Another description',
  },
  // Add more images...
];
```

## 13. Update Feature Highlights

### In `app/page.tsx` - "Why Choose Us" section:

```typescript
[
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
  // Add your own features
  {
    icon: Star,
    title: 'Your Feature',
    description: 'Your feature description',
  },
]
```

Available icons from lucide-react:
- `Wine`, `Users`, `Clock`, `MapPin`
- `Star`, `Heart`, `Zap`, `Shield`
- `Award`, `Smile`, `Leaf`, `Flame`
- [See all icons](https://lucide.dev)

## 14. Add an About Page (Optional)

Create `/app/about/page.tsx`:

```typescript
'use client';

import Image from 'next/image';
import Navbar from '@/components/navbar';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-28 pb-12 px-4 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-light text-amber-900 mb-6">
            About Us
          </h1>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            Your restaurant's story...
          </p>
          {/* Add your content */}
        </div>
      </section>

      {/* Footer... */}
    </main>
  );
}
```

## 15. Change Navigation Links

### In `components/navbar.tsx`

```typescript
const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/reservation', label: 'Reservation' },
  { href: '/contact', label: 'Contact' },
  // Add new links
  { href: '/about', label: 'About Us' },
  { href: '/blog', label: 'Blog' },
];
```

---

## Quick Copy-Paste Summary

```typescript
// Restaurant Name
"Your Restaurant Name"

// WhatsApp Number
"https://wa.me/12025551234"

// Email
"your-email@yoursite.com"

// Phone
"+1 (555) 123-4567"

// Hours
"Lunch: 11:30 AM - 2:00 PM\nDinner: 5:00 PM - 10:00 PM"

// Address
"123 Your Street\nYour City, State 12345"
```

---

**Pro Tips:**
- Search for "The Lighthouse" to find all instances
- Test locally with `npm run dev` after changes
- Check mobile view for all customizations
- Rebuild with `npm run build` before deploying

**Happy customizing!** 🍽️
