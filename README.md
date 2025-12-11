# 📱 National ID Scanner

AI-powered Egyptian National ID scanner using Tesseract OCR and Supabase.

## Features

- ✅ Camera capture with preview
- ✅ AI-powered number recognition (Arabic numerals)
- ✅ Manual ID entry
- ✅ User authentication
- ✅ Database storage with Supabase
- ✅ Mobile-friendly UI
- ✅ Offline-capable OCR (runs locally)

## Deployment on Vercel

### Prerequisites
- GitHub account (to push your code)
- Vercel account (free at vercel.com)
- Supabase project with tables set up

### Step 1: Push to GitHub

```bash
cd /home/mostafa/Downloads/national-id-latest
git init
git add .
git commit -m "Initial commit: National ID Scanner"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/national-id-scanner.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"New Project"**
3. Select your GitHub repository
4. Click **"Import"**
5. Add environment variables:
   - `SUPABASE_URL`: Your Supabase URL
   - `SUPABASE_KEY`: Your Supabase service role key (from Supabase dashboard)
6. Click **"Deploy"**

### Step 3: Test on Mobile

Once deployed:
1. Vercel will give you a URL like `https://your-project.vercel.app`
2. Open on your mobile device
3. Test camera and scanning functionality

## Environment Variables

Create a `.env.local` file locally (not committed to Git):

```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-service-key-here
```

## Database Setup (Supabase)

### Users Table
```sql
CREATE TABLE users (
  id BIGSERIAL PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### National ID Table
```sql
CREATE TABLE national_id (
  id BIGSERIAL PRIMARY KEY,
  id_number VARCHAR(14) UNIQUE NOT NULL,
  username VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  FOREIGN KEY (username) REFERENCES users(username)
);
```

## API Endpoints

### POST /api/db
- **action: "login"** - Authenticate user
- **action: "checkDuplicate"** - Check if ID exists
- **action: "saveId"** - Save new national ID

## Mobile Testing Tips

- **Good lighting** is essential for OCR
- **Steady camera** - hold phone steady for 2-3 seconds
- **Clear numbers** - ensure ID numbers are visible and in focus
- **Correct angle** - position the card flat on a surface

## Troubleshooting

### "Tesseract initialization failed"
- Clear browser cache
- Try a different browser
- Ensure JavaScript is enabled

### "Cannot access camera"
- Grant camera permissions to the site
- Use HTTPS (Vercel provides this automatically)
- Try a different browser

### Database connection errors
- Verify SUPABASE_URL and SUPABASE_KEY are correct
- Check Supabase project is active
- Ensure tables exist with correct schema

## Performance Notes

- First load: ~2-3 seconds (Tesseract initializes)
- Subsequent scans: ~1-2 seconds
- Works offline for OCR (camera requires online)
- Database operations require internet

## Security

⚠️ Never commit `.env` files  
⚠️ Use service role key only on backend (Vercel API)  
⚠️ Public key is safe in frontend code

## License

MIT

## Support

For issues or improvements, create a GitHub issue.
