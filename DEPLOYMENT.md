# Deployment Guide - The Lighthouse Restaurant Website

## Quick Start - Deploy to Vercel (Recommended)

### Option 1: Using v0 Platform

1. **Download the project**
   - Click "Download ZIP" from the v0 project
   - Extract the files

2. **Use shadcn CLI** (Fastest way)
   ```bash
   npx shadcn-ui@latest init -d
   # This will set up everything and deploy to Vercel automatically
   ```

3. **Or push to GitHub and connect Vercel:**
   - Create a GitHub repository
   - Push your code
   - Go to vercel.com and connect the repo

### Option 2: Direct Vercel Deployment

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow the prompts**
   - Select project name
   - Select framework (Next.js)
   - Confirm settings

## Environment Variables

No environment variables required for basic setup. WhatsApp integration uses direct links (no API key needed).

## Pre-Deployment Checklist

- [ ] Update restaurant name in `app/layout.tsx`
- [ ] Update WhatsApp number in all pages
- [ ] Replace images in `/public/` folder
- [ ] Update business hours and contact info
- [ ] Update Google Maps embed code in `app/contact/page.tsx`
- [ ] Customize menu items and prices in `app/menu/page.tsx`
- [ ] Test all forms locally with `npm run dev`
- [ ] Update meta descriptions for SEO

## Deploy to Different Platforms

### Vercel (Recommended)

**Advantages:**
- Easiest setup
- Best Next.js support
- Built-in analytics
- Automatic deployments on git push
- Free tier available

**Steps:**
1. Push code to GitHub
2. Go to vercel.com
3. Click "New Project"
4. Select repository
5. Click "Deploy"

### Netlify

**Steps:**
1. Build your project:
   ```bash
   npm run build
   ```

2. Connect your GitHub repo to Netlify
3. Build command: `npm run build`
4. Publish directory: `.next`

### GitHub Pages

Not recommended for Next.js applications. Use Vercel instead.

### Self-Hosted (VPS/Server)

**Requirements:**
- Node.js 18+ installed
- Port 3000 available

**Steps:**
```bash
# SSH into your server
ssh user@your-server.com

# Clone your repository
git clone https://github.com/yourname/lighthouse.git
cd lighthouse

# Install dependencies
npm install

# Build
npm run build

# Start with PM2 (recommended for production)
npm install -g pm2
pm2 start npm --name "lighthouse" -- start

# View logs
pm2 logs lighthouse

# Setup auto-restart on reboot
pm2 startup
pm2 save
```

**Setup Nginx Reverse Proxy:**
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Custom Domain Setup

### For Vercel:
1. Go to project settings
2. Click "Domains"
3. Add your domain
4. Update DNS records as instructed
5. Wait for DNS propagation (15-30 minutes)

### DNS Records (typically):
```
CNAME record: yourdomain.com → cname.vercel.app
```

## SSL/HTTPS

### Vercel:
Automatic with any domain

### Self-Hosted:
Use Let's Encrypt:
```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Generate certificate
sudo certbot certonly --nginx -d yourdomain.com

# Auto-renew
sudo certbot renew --dry-run
```

## Performance Monitoring

### Vercel Analytics
- Built-in to Vercel projects
- Monitor Web Vitals
- Check deployment status

### Google Analytics (Optional)
Add to `app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/next'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

## Continuous Deployment

### Automatic Deployments on Git Push

**Vercel:**
Every push to main branch automatically deploys

**Setup:**
1. Connect GitHub repository
2. Push changes:
   ```bash
   git add .
   git commit -m "Update menu"
   git push origin main
   ```
3. Vercel automatically builds and deploys

## Backup & Version Control

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Initial commit
git commit -m "Initial commit: Lighthouse restaurant website"

# Add remote
git remote add origin https://github.com/yourname/lighthouse.git

# Push to GitHub
git push -u origin main
```

## Maintenance

### Regular Tasks

**Weekly:**
- Check deployment status
- Monitor forms are working
- Test WhatsApp links

**Monthly:**
- Review analytics
- Update menu items
- Check broken links
- Backup database (if added later)

### Updates

To update dependencies:
```bash
npm update
npm run build
git add package.json package-lock.json
git commit -m "Update dependencies"
git push origin main
```

## Troubleshooting

### Build Fails
```bash
# Clear build cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules
npm install

# Try building again
npm run build
```

### Deployment Takes Too Long
- Check for large images (optimize in `/public/`)
- Remove unused dependencies
- Check for heavy npm packages

### WhatsApp Links Not Working
- Verify phone number format: `https://wa.me/1234567890`
- Test with international format: `https://wa.me/+11234567890`

### Forms Not Submitting
- Check console for JavaScript errors
- Verify WhatsApp number is correct
- Test form validation locally

### Images Not Showing
- Verify image files exist in `/public/`
- Check file paths in code match filenames
- Clear browser cache and rebuild: `npm run build`

## Security Considerations

✅ **Already implemented:**
- Form validation
- No sensitive data in client code
- HTTPS by default on Vercel
- Content Security Policy headers
- No database (safer for simple projects)

⚠️ **If adding backend/database:**
- Use environment variables for API keys
- Implement rate limiting
- Add CORS headers
- Validate all inputs server-side
- Use HTTPS only
- Hash passwords with bcrypt

## Post-Deployment

1. **Test Everything**
   - Click all links
   - Submit forms
   - Test on mobile
   - Check images load

2. **SEO**
   - Verify meta tags in browser DevTools
   - Submit to Google Search Console
   - Add sitemap (optional)

3. **Analytics**
   - Enable Vercel Analytics
   - Set up Google Analytics
   - Monitor performance

4. **Monitoring**
   - Set up error tracking
   - Monitor page load times
   - Check uptime

## Support Resources

- **Next.js Docs:** https://nextjs.org/docs
- **Vercel Docs:** https://vercel.com/docs
- **Tailwind CSS:** https://tailwindcss.com
- **shadcn/ui:** https://ui.shadcn.com

## Cost Estimate

**Vercel:**
- Free tier: Perfect for this project
- Pro tier: $20/month (unnecessary for restaurant site)

**Custom Domain:**
- $10-15/year

**Total:** Starting at free, $10-15/year with custom domain

---

**You're ready to deploy!** Start with Vercel for easiest setup and best performance.
