# The Lighthouse - Fine Dining Restaurant Website

A sophisticated, fully responsive Next.js restaurant demo website showcasing modern web design and best practices. Perfect for your portfolio!

## Features

✨ **Modern Design**
- Elegant, professional fine dining aesthetic
- Responsive mobile-first design
- Smooth animations and transitions
- Sophisticated color scheme (amber/gold theme)

🍽️ **Complete Pages**
- **Home** - Hero section, features, call-to-action
- **Menu** - Interactive menu with dish images, descriptions, and prices
- **Reservation** - Fully validated reservation form with WhatsApp integration
- **Gallery** - Elegant image gallery with hover effects
- **Contact** - Contact form with Google Maps embed and validation

⚙️ **Technical Features**
- Full form validation (name, email, date, time, phone)
- WhatsApp integration for orders and reservations
- Google Maps embed
- Professional image handling with Next.js Image optimization
- Responsive navigation with mobile menu
- Clean, modular component structure
- TypeScript for type safety

## Tech Stack

- **Framework:** Next.js 16.1.6 (Latest)
- **Styling:** Tailwind CSS 4.2
- **Components:** React 19.2.4 with Hooks
- **UI Components:** shadcn/ui
- **Icons:** Lucide React
- **Form Handling:** React Hook Form with Zod validation

## Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout with metadata
│   ├── page.tsx                # Home page
│   ├── menu/
│   │   └── page.tsx            # Menu page
│   ├── reservation/
│   │   └── page.tsx            # Reservation page
│   ├── gallery/
│   │   └── page.tsx            # Gallery page
│   ├── contact/
│   │   └── page.tsx            # Contact page
│   └── globals.css             # Global styles with design tokens
├── components/
│   └── navbar.tsx              # Navigation component
├── public/
│   ├── hero.jpg                # Hero image
│   ├── dish1.jpg               # Dish images
│   ├── dish2.jpg
│   ├── dish3.jpg
│   ├── gallery1.jpg            # Gallery images
│   └── gallery2.jpg
├── package.json
├── tsconfig.json
├── next.config.mjs
├── tailwind.config.ts
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18.17+ 
- npm or pnpm

### Local Setup

1. **Clone or download the project**
   ```bash
   # If using git
   git clone <repository-url>
   cd lighthouse-restaurant
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

### Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## Customization Guide

### Update Restaurant Details

Edit these files to customize the restaurant info:

**app/layout.tsx**
```typescript
export const metadata: Metadata = {
  title: 'Your Restaurant Name',
  description: 'Your restaurant description',
  ...
}
```

**app/page.tsx**
- Update hero section text and images
- Modify restaurant description
- Change business hours

**components/navbar.tsx**
- Update restaurant name/logo
- Modify WhatsApp number: `https://wa.me/YOUR_NUMBER`

**app/menu/page.tsx**
- Add your menu items with prices
- Update dish descriptions
- Add your own images

**app/reservation/page.tsx**
- Update available time slots
- Modify WhatsApp number
- Customize reservation policies

**app/contact/page.tsx**
- Update address, phone, email
- Change Google Maps embed code
- Modify contact details

### Update Images

1. Replace images in `/public/` folder:
   - `hero.jpg` - Main hero image
   - `dish1.jpg`, `dish2.jpg`, `dish3.jpg` - Menu items
   - `gallery1.jpg`, `gallery2.jpg` - Gallery images

2. Images are optimized with Next.js Image component

### Customize Colors

Edit `/app/globals.css` to change the theme:

```css
:root {
  --primary: oklch(0.35 0.15 40);      /* Gold/Amber */
  --background: oklch(0.98 0.01 290);  /* Off-white */
  --foreground: oklch(0.15 0.01 290);  /* Dark brown */
  /* ... other colors ... */
}
```

### Update Google Maps

In `app/contact/page.tsx`, replace the iframe embed:

```typescript
<iframe
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
  ...
/>
```

Get your embed code:
1. Go to [Google Maps](https://maps.google.com)
2. Find your location
3. Click "Share" → "Embed a map"
4. Copy the embed code

### WhatsApp Integration

Update WhatsApp business number in:
- `components/navbar.tsx` - "Order Now" button
- `app/page.tsx` - Home CTA buttons
- `app/menu/page.tsx` - Order form
- `app/reservation/page.tsx` - Reservation form
- `app/contact/page.tsx` - Contact form

Replace `1234567890` with your business number:
```
https://wa.me/YOUR_PHONE_NUMBER
```

## Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your GitHub repository
   - Click "Deploy"

3. **Configure Domain**
   - Go to Vercel project settings
   - Add custom domain
   - Update DNS records

### Deploy to Other Platforms

**Netlify:**
```bash
npm run build
# Connect repository to Netlify
```

**Self-hosting:**
```bash
npm run build
npm start
# Server runs on port 3000
```

## Performance Optimizations

- ✅ Image optimization with Next.js Image component
- ✅ Code splitting and lazy loading
- ✅ CSS minification with Tailwind
- ✅ Font optimization
- ✅ SEO-friendly metadata
- ✅ Mobile-first responsive design

## Best Practices Implemented

- 📱 Mobile-first responsive design
- ♿ Semantic HTML and accessibility
- 🔐 Form validation and security
- 📊 Component modularity
- 🎨 Design system with CSS variables
- 📝 TypeScript for type safety
- 🚀 Next.js 16 features (App Router, Server Components)
- 🎯 SEO metadata and structured data

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Form Validation

All forms include comprehensive validation:

**Reservation Form:**
- Name: Required, minimum 2 characters
- Email: Valid email format
- Phone: Valid phone format, minimum 10 digits
- Date: Must be in the future
- Time: Required time selection
- Guests: 1-12 guests

**Contact Form:**
- Name: Required
- Email: Valid email format
- Subject: Required
- Message: Required, minimum 10 characters

## Features to Add (Enhancement Ideas)

- [ ] User reviews/testimonials section
- [ ] Newsletter signup
- [ ] Special events/private dining page
- [ ] Menu categories/filters
- [ ] Online booking integration
- [ ] Chef's special section
- [ ] Blog/articles section
- [ ] Social media integration
- [ ] Photo carousel/lightbox
- [ ] Seasonal menu updates

## Troubleshooting

**Port already in use:**
```bash
npm run dev -- -p 3001
```

**Build errors:**
```bash
rm -rf .next node_modules
npm install
npm run build
```

**Image not loading:**
- Check image path in `/public/` folder
- Verify correct file extension (jpg, png, etc.)
- Clear Next.js cache: `rm -rf .next`

## License

This project is free to use for portfolio and commercial purposes.

## Support

For questions or issues:
- Check Next.js documentation: https://nextjs.org
- Tailwind CSS docs: https://tailwindcss.com
- shadcn/ui components: https://ui.shadcn.com

## Made with ❤️

A modern restaurant website template for showcasing your web development skills. Perfect for:
- Portfolio projects
- Client demonstrations
- Restaurant websites
- Hospitality industry projects
- Learning modern web development

---

**Ready to deploy?** Push to GitHub and connect to Vercel in just a few clicks!
