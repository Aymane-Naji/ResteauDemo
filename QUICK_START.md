# Quick Start Guide - The Lighthouse Restaurant Website

Get your restaurant website running in 2 minutes!

## 1. Start Development Server

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser

## 2. Customize Your Restaurant (Essential)

### Update Restaurant Name & Details
**File:** `app/layout.tsx`
```typescript
// Change this:
title: 'The Lighthouse - Fine Dining Restaurant',
description: 'Experience exquisite cuisine...',

// To your restaurant:
title: 'Your Restaurant Name - Fine Dining',
description: 'Your restaurant description',
```

### Update WhatsApp Number
Replace `1234567890` with your WhatsApp business number in these files:
- `components/navbar.tsx`
- `app/page.tsx`
- `app/menu/page.tsx`
- `app/reservation/page.tsx`
- `app/contact/page.tsx`

**Example:**
```typescript
// Change from:
href="https://wa.me/1234567890?text=..."

// To:
href="https://wa.me/+12125551234?text=..."
```

### Update Contact Information
**File:** `app/contact/page.tsx` (and footer in each page)
```typescript
'Phone': '+1 (555) 123-4567'  // Your phone
'Email': 'info@thelighthouse.com'  // Your email
'Address': 'Your Restaurant Address'
```

### Update Business Hours
Found in footer of each page and contact page:
```
Lunch: 12:00 PM - 2:30 PM
Dinner: 6:00 PM - 11:00 PM
Closed Mondays
```

## 3. Add Your Images

Replace images in `/public/` folder:
- `hero.jpg` - Main hero image (hero section)
- `dish1.jpg`, `dish2.jpg`, `dish3.jpg` - Menu dish images
- `gallery1.jpg`, `gallery2.jpg` - Gallery images

**Pro tip:** Use high-quality, professional food photography

## 4. Update Menu

**File:** `app/menu/page.tsx`

Find the `menuData` object and update:
```typescript
const menuData = {
  appetizers: [
    {
      name: 'Your Appetizer Name',
      description: 'Your description here',
      price: 18,
      image: '/dish1.jpg',
    },
    // Add more items...
  ],
  entrees: [
    // Your entrees...
  ],
  desserts: [
    // Your desserts...
  ],
};
```

## 5. Update Google Maps

**File:** `app/contact/page.tsx`

1. Go to [Google Maps](https://maps.google.com)
2. Search your restaurant location
3. Click "Share" → "Embed a map"
4. Copy the embed code
5. Replace the iframe in contact page:

```typescript
<iframe
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
  width="100%"
  height="100%"
  style={{ border: 0 }}
  allowFullScreen={true}
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
></iframe>
```

## 6. Test Everything Locally

```bash
# While dev server is running, test:
- Click all navigation links ✓
- Test reservation form (try invalid data) ✓
- Test contact form ✓
- Check images load ✓
- Test on mobile (Chrome DevTools) ✓
- Click WhatsApp buttons ✓
```

## 7. Deploy to Vercel (Easiest Option)

### Option A: v0 Platform (Fastest)
1. Click "Download ZIP" from v0
2. Extract files
3. Run: `npx shadcn-ui@latest init -d`
4. Follow prompts to deploy

### Option B: GitHub + Vercel
1. Create GitHub repository
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your GitHub repository
5. Click "Deploy"

Done! Your site is live!

## Common Customizations

### Change Color Theme
**File:** `app/globals.css`

```css
:root {
  /* Amber/Gold theme (default) */
  --primary: oklch(0.35 0.15 40);
  
  /* To change to different colors, adjust the numbers */
  /* Green: oklch(0.35 0.15 140) */
  /* Blue: oklch(0.35 0.15 250) */
  /* Red: oklch(0.35 0.15 20) */
}
```

### Change Restaurant Name
Search for "The Lighthouse" and replace with your restaurant name in:
- `app/layout.tsx`
- `components/navbar.tsx`
- `app/page.tsx`
- All page footers

### Hide/Show Reservation Button
In `components/navbar.tsx`, find and remove or comment:
```typescript
<a href="/reservation" ...>Book Now</a>
```

## File Structure Reference

```
app/
  ├── page.tsx          → Home page
  ├── layout.tsx        → Site header & metadata
  ├── globals.css       → Colors & fonts
  ├── menu/page.tsx     → Menu page
  ├── gallery/page.tsx  → Gallery page
  ├── reservation/page.tsx → Booking form
  └── contact/page.tsx  → Contact & location

components/
  └── navbar.tsx        → Navigation bar

public/
  ├── hero.jpg
  ├── dish1-3.jpg
  └── gallery1-2.jpg
```

## Next Steps

1. Customize all text and images (10 min)
2. Test locally (5 min)
3. Deploy to Vercel (2 min)
4. Set up custom domain (optional)
5. Share with clients/portfolio

## Deployment Checklist

- [ ] Updated restaurant name
- [ ] Updated WhatsApp number
- [ ] Updated contact info
- [ ] Replaced hero image
- [ ] Updated menu items
- [ ] Replaced menu images
- [ ] Updated Google Maps
- [ ] Tested all forms
- [ ] Tested on mobile
- [ ] Deployed to Vercel

## Getting Help

- **Next.js:** https://nextjs.org/docs
- **Tailwind:** https://tailwindcss.com
- **Components:** https://ui.shadcn.com
- **Deployment:** See `DEPLOYMENT.md`

## Key Features Ready to Use

✅ Fully responsive design (mobile, tablet, desktop)
✅ Form validation with error messages
✅ WhatsApp integration for orders & reservations
✅ Google Maps embed
✅ Image optimization
✅ SEO metadata
✅ Fast performance
✅ Professional styling

## Performance Tips

- Images are optimized with Next.js Image component
- CSS is minified with Tailwind
- Code splitting is automatic
- No extra dependencies needed

## Common Issues & Fixes

**WhatsApp link not working?**
- Use format: `https://wa.me/1234567890` (no +1 or dashes)
- Test the link in a browser first

**Images not showing?**
```bash
rm -rf .next
npm run dev
```

**Form not submitting?**
- Check browser console for errors
- Verify WhatsApp number is correct
- Clear browser cache

**Deploy failing?**
```bash
npm install
npm run build
# If build succeeds locally, it will deploy fine
```

---

**You're all set!** Your restaurant website is ready to customize and deploy. Good luck! 🍽️
