# 🔗 How Your URLs Connect

## Your Current Setup

```
Main Domain: https://aurousacademy.com
├── React App (Existing)
│   ├── / (Home)
│   ├── /blog (Blog listing - STAYS IN REACT) ✅
│   ├── /courses
│   ├── /about
│   └── ... (all other pages)
│
└── Next.js App (New - This folder)
    └── /blogDetails/:id/:slug (Blog details ONLY) ✅
```

## How Users Navigate

### Step 1: User visits blog listing
```
User clicks → https://aurousacademy.com/blog
             ↓
      Your React App shows blog listing
             ↓
   User sees list of blog posts with "Read More" buttons
```

### Step 2: User clicks on a blog
```
User clicks "Read More" → /blogDetails/688276/jee-advanced-result-celebration-2024
                         ↓
                   Nginx/Proxy detects /blogDetails
                         ↓
               Routes to Next.js App (Port 3001)
                         ↓
          Next.js fetches blog data from API
                         ↓
        Generates HTML with proper SEO meta tags
                         ↓
             User sees blog detail page
```

## Nginx Configuration

```nginx
server {
    server_name aurousacademy.com;

    # ONLY blog details → Next.js (for SEO)
    location /blog/ {
        proxy_pass http://localhost:5000;
        proxy_set_header Host $host;
    }

    # Everything else (including /blog) → React
    location / {
        root /var/www/aurous-react/dist;
        try_files $uri /index.html;
    }
}
```

## Your React App Links (No Changes!)

Your existing blog listing at `/blog` should have links like:

```jsx
// This stays exactly the same! ✅
<Link to={`/blog/${blog._id}/${createSlug(blog.title)}`}>
  Read More
</Link>
```

When clicked:
1. Browser navigates to `/blog/606271/...`
2. Nginx intercepts and routes to Next.js
3. Next.js renders with SEO tags
4. Social media bots see proper meta tags!

## URL Examples

| URL | Handled By | Purpose |
|-----|------------|---------|
| `https://aurousacademy.com/` | React | Home page |
| `https://aurousacademy.com/blog` | React | Blog listing ✅ |
| `https://aurousacademy.com/courses` | React | Courses page |
| `https://aurousacademy.com/blog/606271/jee-mains-2025-result` | Next.js | Blog detail with SEO ✅ |

## What Happens When Shared on WhatsApp

### Before (React only):
```
User shares → https://aurousacademy.com/blogDetails/688276/...
            ↓
WhatsApp bot fetches page
            ↓
Gets generic HTML (no blog data)
            ↓
Shows: "Aurous Academy" (generic) ❌
```

### After (With Next.js):
```
User shares → https://aurousacademy.com/blogDetails/688276/...
            ↓
WhatsApp bot fetches page
            ↓
Nginx routes to Next.js
            ↓
Next.js generates HTML with meta tags
            ↓
Shows: "JEE Advanced Result 2024" with image ✅
```

## Quick Test

1. **Start Next.js:**
   ```bash
   cd blog-nextjs
   npm run dev
   ```

2. **Test URLs:**
   - ✅ http://localhost:5000/blog/606271/test
   - Should show your blog with proper styling!

3. **Configure Nginx** (when deploying):
   - Route `/blog/*` to Next.js
   - Keep everything else on React

## Summary

| Component | URL | App |
|-----------|-----|-----|
| Blog Listing | `/blog` | React (no change) |
| Blog Detail | `/blog/:id/:slug` | Next.js (new) |
| Social Sharing | `/blog/:id/:slug` | Next.js serves HTML with SEO |

**Your React app doesn't need ANY changes!** Just deploy the Next.js app and configure Nginx routing. 🚀
