# Deployment Guide

## Quick Deploy (Pre-Built)

Your app is already built and ready to deploy! The `dist/` folder contains everything needed.

### Option 1: Simple HTTP Server (Test Locally)

**Using Python (if installed):**
```powershell
cd dist
python -m http.server 8080
# Open http://localhost:8080
```

**Using Node.js:**
```powershell
npm install -g http-server
cd dist
http-server -p 8080
# Open http://localhost:8080
```

**Using Vite's preview command (already in package.json):**
```powershell
npm run preview
# Opens on local network, accessible from other devices
```

### Option 2: Deploy to Static Hosting

#### GitHub Pages
1. Push your code to GitHub
2. Go to Settings → Pages
3. Set source to the `dist/` folder or use GitHub Actions
4. Your app will be live at `https://yourusername.github.io/repo-name`

#### Netlify (Drag & Drop)
1. Go to https://app.netlify.com/drop
2. Drag your `dist/` folder onto the page
3. Get instant URL (e.g., `https://random-name.netlify.app`)

#### Vercel
```powershell
npm install -g vercel
vercel --prod
# Follow prompts, set output directory to "dist"
```

### Option 3: Copy to Another Computer (No Build Tools)

**What to package:**
1. Copy the entire `dist/` folder to a USB drive or ZIP it
2. On the target computer:
   - Extract the folder
   - Serve with any web server (see Option 1)
   - Or open `dist/index.html` directly in a browser (limited functionality - service worker won't work with file:// protocol)

### Option 4: Package Source Code for Rebuilding

If you want to rebuild on another computer:

**Create a deployment package:**
```powershell
# Create a clean build
npm run build

# Package necessary files (create a ZIP with these):
# - src/
# - public/
# - tests/
# - package.json
# - package-lock.json
# - index.html
# - README.md
# - DEPLOYMENT.md
# - All .md documentation files
# - speckit.* files
```

**On the target computer:**
```powershell
# Extract the package
# Install dependencies
npm install

# Build the app
npm run build

# Preview/serve
npm run preview
# or
npm run dev  # for development mode
```

## Production Considerations

### Web Server Configuration

For proper service worker and routing support, ensure:

1. **MIME Types**: Ensure `.js` files are served as `application/javascript`
2. **HTTPS**: Service workers require HTTPS (except on localhost)
3. **Caching**: Set appropriate cache headers
4. **SPA Routing**: If you add client-side routing, configure server to serve `index.html` for all routes

### Nginx Example Config
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### Apache Example (.htaccess)
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>

# Cache static assets
<FilesMatch "\.(js|css|png|jpg|jpeg|gif|ico|svg)$">
  Header set Cache-Control "max-age=31536000, public, immutable"
</FilesMatch>
```

## File Size

Your production build is **~9.81 KB** (gzipped), making it extremely fast to load!

## Testing Before Deployment

```powershell
# Run all tests
npm test

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

## Troubleshooting

**Service Worker Issues:**
- Service workers only work over HTTPS or localhost
- Clear browser cache if updates don't appear
- Check browser console for SW registration errors

**Blank Page:**
- Check browser console for errors
- Ensure all files in `dist/` are uploaded
- Verify MIME types are correct

**Cross-Origin Issues:**
- If serving from `file://` protocol, some features won't work
- Always use a web server (even for local testing)

## Environment-Specific Builds

This app doesn't currently use environment variables, but if you need them:

```powershell
# Create .env file
VITE_API_URL=https://api.example.com

# Access in code
import.meta.env.VITE_API_URL
```

## Updates and Maintenance

To update the app on a deployed server:
1. Make changes to source code
2. Run `npm run build`
3. Replace the `dist/` folder on your server
4. Service worker will automatically update cached assets

## Support

- All tests passing: ✅ 69/69
- Production ready: ✅
- Offline support: ✅ (via Service Worker)
- Mobile responsive: ✅

For issues, check the browser console and ensure you're serving over HTTP/HTTPS (not file://).

