# Complete Portfolio Deployment Guide

## Prerequisites
- Git installed on your system
- GitHub account
- Vercel account (free tier available)
- Node.js and npm installed

## Step 1: Prepare Your Codebase

### 1.1 Verify Build Works Locally
```bash
npm run build
npm run start
```
Visit http://localhost:3000 to ensure everything works.

### 1.2 Update Package.json Scripts (if needed)
Your package.json already has the correct scripts:
- `dev`: Development server
- `build`: Production build
- `start`: Production server
- `lint`: Code linting

### 1.3 Environment Variables (Optional)
If you need environment variables, create a `.env.local` file:
```
# Add any environment variables here
# NEXT_PUBLIC_ANALYTICS_ID=your_analytics_id
```

## Step 2: GitHub Repository Setup

### 2.1 Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `portfolio` or `suhail-palazhi-portfolio`
3. Description: "Personal portfolio website built with Next.js"
4. Make it **Public** (so Vercel can access it)
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

### 2.2 Connect Local Repository to GitHub
```bash
# Add the remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git

# Push your code
git push -u origin master
```

### 2.3 Verify Repository Contents
Check your GitHub repository to ensure:
- ✅ All source files are present
- ✅ No sensitive files (.env, .agents/, etc.) are uploaded
- ✅ README.md displays correctly
- ✅ Build passes (GitHub Actions will show this)

## Step 3: Vercel Deployment

### 3.1 Create Vercel Account
1. Go to https://vercel.com
2. Sign up with GitHub (recommended for automatic deployments)
3. Verify your email

### 3.2 Import Your Repository
1. Click "Add New..." → "Project"
2. Import Git Repository
3. Select your `portfolio` repository from GitHub
4. Configure project settings:

**Framework Preset:** Next.js (should auto-detect)
**Root Directory:** `./` (leave default)
**Build Command:** `npm run build` (leave default)
**Output Directory:** `.next` (leave default)
**Install Command:** `npm install` (leave default)

### 3.3 Environment Variables (if any)
In Vercel dashboard:
1. Go to your project → Settings → Environment Variables
2. Add any variables from your `.env.local` file
3. Set environment: Production, Preview, Development as needed

### 3.4 Deploy
1. Click "Deploy"
2. Wait for build to complete (usually 2-3 minutes)
3. Your site will be live at `https://your-project-name.vercel.app`

## Step 4: Custom Domain Setup (Optional)

### 4.1 Purchase Domain
- Recommended: Namecheap, GoDaddy, or Porkbun
- Choose a domain that matches your name (e.g., `suhailpalazhi.com`)

### 4.2 Configure DNS
1. In Vercel dashboard: Project → Settings → Domains
2. Add your custom domain
3. Vercel will show you DNS records to add
4. Go to your domain registrar and add the CNAME record:
   - Type: CNAME
   - Name: `www` (or `@` for root domain)
   - Value: `cname.vercel-dns.com`
   - TTL: 300 (or default)

### 4.3 SSL Certificate
Vercel automatically provides SSL certificates for all domains.

## Step 5: Performance & SEO Optimization

### 5.1 Core Web Vitals
Your Next.js app already includes optimizations:
- ✅ Static generation
- ✅ Image optimization
- ✅ Code splitting
- ✅ CSS optimization

### 5.2 Analytics (Optional)
Add Google Analytics or Vercel Analytics:
```bash
npm install @vercel/analytics
```

Then in `layout.tsx`:
```tsx
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
      <Analytics />
    </html>
  )
}
```

### 5.3 SEO Enhancement
Your metadata is already configured. For additional SEO:
- Add structured data (JSON-LD) for personal info
- Submit sitemap to Google Search Console
- Add Open Graph images for better social sharing

## Step 6: Maintenance & Updates

### 6.1 Automatic Deployments
Every push to `master` branch triggers a new deployment.

### 6.2 Preview Deployments
Pull requests automatically create preview deployments.

### 6.3 Rollbacks
In Vercel dashboard: Deployments → Select deployment → Rollback

### 6.4 Monitoring
- Check Vercel dashboard for performance metrics
- Monitor Core Web Vitals
- Set up error tracking if needed

## Step 7: Content Updates

### 7.1 Update Portfolio Content
Edit files in your local repository:
- `PORTFOLIO_BRIEF.md`: Personal branding
- `src/components/sections/`: Update sections
- `src/app/layout.tsx`: Update metadata

### 7.2 Deploy Changes
```bash
git add .
git commit -m "Update portfolio content"
git push origin master
```
Vercel will automatically redeploy.

## Step 8: Backup & Security

### 8.1 Repository Backup
Your code is safely stored on GitHub.

### 8.2 Security Headers
Vercel automatically adds security headers.

### 8.3 HTTPS
All Vercel sites use HTTPS by default.

## Troubleshooting

### Build Fails
- Check Vercel build logs
- Ensure all dependencies are in package.json
- Verify Node.js version compatibility

### Domain Issues
- Wait 24-48 hours for DNS propagation
- Check DNS records with tools like dnschecker.org
- Clear DNS cache: `ipconfig /flushdns` (Windows)

### Performance Issues
- Use Vercel's analytics to identify bottlenecks
- Optimize images
- Implement lazy loading for heavy components

## Cost Breakdown

- **GitHub**: Free for public repositories
- **Vercel**: Free tier includes:
  - 100GB bandwidth/month
  - 1000 deployments/month
  - Custom domains
  - SSL certificates

## Final Checklist

- [ ] Code builds locally
- [ ] Repository pushed to GitHub
- [ ] Vercel deployment successful
- [ ] Site loads correctly
- [ ] Custom domain configured (optional)
- [ ] HTTPS enabled
- [ ] Analytics set up (optional)
- [ ] SEO metadata correct
- [ ] Mobile responsive
- [ ] Fast loading times

## Support Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Vercel Docs**: https://vercel.com/docs
- **GitHub Docs**: https://docs.github.com
- **Portfolio Issues**: Check browser console for errors

Your portfolio is now live and ready to showcase your work! 🚀