# Aurous Academy Blog - Next.js SSR

This is a **Server-Side Rendered (SSR)** Next.js application specifically for handling blog detail pages with proper SEO and social media sharing support.

## 🎯 Purpose

This app handles **ONLY** the blog detail pages (`/blog/:id/:slug`) with proper SEO metadata. This ensures:
- ✅ Perfect SEO with dynamic meta tags
- ✅ WhatsApp/Facebook/Twitter previews work correctly
- ✅ Fast page loads
- ✅ Google indexing with proper content

## 📌 URL Structure

- **React App** (https://aurousacademy.com):
  - `/` - Home page
  - `/blog` - Blog listing page ✅ (Your existing React component)
  - `/courses` - Courses page
  - `/about` - About page
  - All other routes...

- **Next.js App** (This project):
  - `/blog/606271/jee-mains-2025-result` - Individual blog pages ✅

## 📁 Project Structure

```
blog-nextjs/
├── app/
│   ├── blog/
│   │   └── [id]/
│   │       └── [slug]/
│   │           ├── page.js              # Server component with SEO metadata
│   │           └── BlogDetailsClient.js # Client component with UI
│   ├── lib/
│   │   └── api.js                       # API functions
│   ├── layout.js                        # Root layout
│   ├── page.js                          # Home page
│   └── globals.css                      # Global styles
├── package.json
├── next.config.js
└── README.md
```

## 🚀 Installation

### Step 1: Install Dependencies

```bash
cd blog-nextjs
npm install
```

### Step 2: Run Development Server

```bash
npm run dev
```

The app will run on **http://localhost:3001**

### Step 3: Test Blog Pages

Visit:
- http://localhost:3001/blog/688276/jee-advanced-result-celebration-2024
- http://localhost:3001/blogDetails/688276/jee-advanced-result-celebration-2024

## 📦 Deployment Options

### **Option 1: Vercel (Recommended - FREE)**

1. Push this folder to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import the `blog-nextjs` repository
4. Deploy!

**You'll get:** `https://aurous-blog.vercel.app` (or your custom domain)

**Then configure your Nginx/proxy to route only blog details to Vercel:**
```
https://aurousacademy.com/blog → React app (listing page)
https://aurousacademy.com/blogDetails/* → Next.js on Vercel
https://aurousacademy.com/* → React app (everything else)
```

### **Option 2: Netlify**

1. Push to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Import repository
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Deploy!

### **Option 3: Your Own Server (Node.js)**

1. Build the app:
```bash
npm run build
```

2. Start production server:
```bash
npm start
```

3. Use PM2 to keep it running:
```bash
npm install -g pm2
pm2 start npm --name "aurous-blog" -- start
pm2 save
pm2 startup
```

## 🔧 Nginx Configuration (If using your own server)

### Path-based routing (Recommended)

Add this to your Nginx config:

```nginx
server {
    listen 80;
    server_name aurousacademy.com;

    # ONLY blog detail pages → Next.js (SSR for SEO)
    location /blogDetails/ {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # Everything else including /blog listing → React app
    location / {
        root /var/www/aurous-react/dist;
        try_files $uri $uri/ /index.html;
    }
}
```

### Subdomain routing

```nginx
# Main site
server {
    listen 80;
    server_name aurousacademy.com;
    
    location / {
        root /var/www/aurous-react/dist;
        try_files $uri $uri/ /index.html;
    }
}

# Blog subdomain
server {
    listen 80;
    server_name blog.aurousacademy.com;
    
    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 🔗 React App Links (No Changes Needed!)

Your existing React app links at `/blog` page should already be pointing to:

```javascript
// Your existing links in React app - keep them as is!
<Link to={`/blogDetails/${blogId}/${slug}`}>Read More</Link>

// or
<a href={`/blogDetails/${blogId}/${slug}`}>Read More</a>
```

**No changes needed!** Nginx will automatically route `/blogDetails/*` to the Next.js app.

## 🧪 Testing SEO Tags

### Method 1: Facebook Debugger
1. Go to: https://developers.facebook.com/tools/debug/
2. Enter your blog URL
3. Click "Scrape Again"
4. Check if OG tags appear correctly

### Method 2: WhatsApp Preview
1. Send the blog URL to yourself on WhatsApp
2. Check if the preview shows the correct:
   - Title
   - Description
   - Image

### Method 3: Twitter Card Validator
1. Go to: https://cards-dev.twitter.com/validator
2. Enter your blog URL
3. Check the preview

### Method 4: View Page Source
1. Visit your blog URL
2. Right-click → "View Page Source"
3. Search for `<meta property="og:` tags
4. They should show your dynamic blog data, not default values

## 🎨 Customization

### Update API Endpoint

Edit [app/lib/api.js](app/lib/api.js):
```javascript
const BASE_URL = "https://your-api.com/";
```

### Update Default Logo/Image

Edit [app/blog/[id]/[slug]/page.js](app/blog/[id]/[slug]/page.js):
```javascript
const blogImage = extractFirstImage(blog.blog) || 'YOUR_DEFAULT_IMAGE_URL';
```

### Update Site Name

Edit [app/blog/[id]/[slug]/page.js](app/blog/[id]/[slug]/page.js):
```javascript
siteName: 'Your Site Name',
```

## 📊 How It Works

1. **User/Bot visits:** `/blogDetails/688276/jee-result`
2. **Next.js Server:**
   - Fetches blog data from API
   - Generates HTML with proper meta tags
   - Sends complete HTML to browser/bot
3. **Social Media Bots:**
   - Read the HTML (no JavaScript needed)
   - Extract OG tags, title, description, image
   - Show perfect preview!

## 🐛 Troubleshooting

### Issue: OG tags not updating
**Solution:** Clear cache on Facebook/WhatsApp debugger

### Issue: 404 on blog pages
**Solution:** Check Nginx/proxy configuration

### Issue: API not fetching data
**Solution:** Check CORS settings on your backend

### Issue: Images not loading
**Solution:** Add your image domain to `next.config.js`:
```javascript
images: {
  domains: ['your-image-domain.com'],
}
```

## 📞 Support

For issues, contact your development team or refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Deployment Docs](https://vercel.com/docs)

---

## ✅ Final Checklist

- [ ] Install dependencies (`npm install`)
- [ ] Test locally (`npm run dev`)
- [ ] Deploy to Vercel/Netlify/Server
- [ ] Configure domain/proxy
- [ ] Update React app links
- [ ] Test SEO tags with Facebook Debugger
- [ ] Test WhatsApp preview
- [ ] Test Twitter card
- [ ] Celebrate! 🎉

---

**Made with ❤️ for Aurous Academy**
