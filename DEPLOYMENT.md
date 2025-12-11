# 🚀 Quick Start Guide

## 1. Setup GitHub Repository

```bash
cd /home/mostafa/Downloads/national-id-latest

# Initialize Git
git init
git add .
git commit -m "Initial commit: National ID Scanner"
git branch -M main

# Add your GitHub repo (replace with your username)
git remote add origin https://github.com/YOUR_USERNAME/national-id-scanner.git
git push -u origin main
```

## 2. Deploy to Vercel

1. Go to https://vercel.com
2. Click **"New Project"**
3. Select **"Import Git Repository"**
4. Find and select `national-id-scanner`
5. Click **"Import"**

### Configure Environment Variables

In the Vercel dashboard, before deploying:

1. Click **"Environment Variables"**
2. Add two variables:

| Name | Value |
|------|-------|
| `SUPABASE_URL` | `https://your-project.supabase.co` |
| `SUPABASE_KEY` | `your-service-role-key` |

Get these from your Supabase dashboard:
- Go to **Settings > API**
- Copy **Project URL** → `SUPABASE_URL`
- Copy **Service Role Secret** → `SUPABASE_KEY`

3. Click **"Deploy"**

## 3. Wait for Deployment

- Vercel will build and deploy automatically
- You'll get a URL like: `https://national-id-scanner.vercel.app`
- Test it on mobile by scanning the QR code

## 4. Troubleshooting

### "API Error: Invalid Request"
- Check SUPABASE_URL and SUPABASE_KEY in Vercel Settings
- Verify tables exist in Supabase

### "Cannot access camera on mobile"
- Must use **HTTPS** (Vercel provides this)
- Grant camera permissions in browser settings
- Try Chrome instead of Safari

### "Tesseract initialization failed"
- Clear browser cache
- Try a different browser
- Check internet connection (first load downloads models)

## 5. Database Tables

Make sure these exist in Supabase:

```sql
-- Users table
CREATE TABLE users (
  id BIGSERIAL PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);

-- National ID table
CREATE TABLE national_id (
  id BIGSERIAL PRIMARY KEY,
  id_number VARCHAR(14) UNIQUE NOT NULL,
  username VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  FOREIGN KEY (username) REFERENCES users(username)
);
```

## 6. Test Users

Add test users to Supabase `users` table:

| username | password | is_active |
|----------|----------|-----------|
| `test` | `123456` | `true` |
| `admin` | `admin123` | `true` |

## 7. Mobile Testing Tips

✅ **Good lighting** - essential for OCR  
✅ **Steady hand** - hold phone steady for 2-3 seconds  
✅ **Clear view** - ensure numbers are visible and in focus  
✅ **Flat card** - place ID card flat on a surface  
✅ **Keep at distance** - about 15-20cm from camera  

## 8. Performance Notes

- **First load**: 2-3 seconds (Tesseract model downloads)
- **Scans after**: 1-2 seconds
- **Works offline**: OCR runs locally
- **Requires internet**: For camera and database

## 9. Custom Domain

To use your own domain:

1. In Vercel Dashboard → Project Settings
2. Go to **Domains**
3. Add your domain and follow DNS setup

---

**Need help?** Check the main README.md file for more details.
