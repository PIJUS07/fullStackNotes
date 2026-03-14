# 🚀 Step-by-Step Deployment Guide

## Part 1: Prepare Your Project Locally

### ✅ Step 1: Install Dependencies

Open your terminal/PowerShell and navigate to your project folder:

```bash
cd c:\Users\PIJUS DAS\Downloads\fullStackFlaskNotes-main\fullStackFlaskNotes-main
```

Create and activate virtual environment:

```bash
python -m venv venv
venv\Scripts\activate
```

Install all requirements:

```bash
pip install -r requirements.txt
```

### ✅ Step 2: Test Locally

Run the app:

```bash
python main.py
```

Visit: http://localhost:5000

If it works - Great! 🎉

Stop the server: `Ctrl + C`

---

## Part 2: Upload to GitHub

### ✅ Step 1: Create a GitHub Account

1. Go to [github.com](https://github.com)
2. Click **Sign up**
3. Enter email, password, and username
4. Verify your email

### ✅ Step 2: Create a New Repository

1. Click **+** icon (top right) → **New Repository**
2. Repository name: `fullStackNotes`
3. Description: "A modern note-taking web application"
4. **Select Private** (or Public if you want it visible)
5. **Do NOT** check "Initialize with README"
6. Click **Create Repository**

### ✅ Step 3: Set Up Git Locally

In your project folder, open PowerShell and run:

```bash
# Initialize git
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Full Stack Notes App with improved UI"

# Set main branch (if needed)
git branch -M main
```

### ✅ Step 4: Connect to GitHub

Copy the commands from your GitHub repo page. They should look like:

```bash
git remote add origin https://github.com/YOUR_USERNAME/fullStackNotes.git
git push -u origin main
```

**Your app is now on GitHub!** ✨

---

## Part 3: Deploy to Render

### ✅ Step 1: Create Render Account

1. Go to [render.com](https://render.com)
2. Click **Sign up**
3. **Choose "Sign up with GitHub"** (easiest)
4. Authorize Render to access your GitHub account
5. Complete signup

### ✅ Step 2: Create a New Service

1. Click **New +** button (top right)
2. Select **Web Service**
3. Select your `fullStackNotes` repository
4. Click **Connect**

### ✅ Step 3: Configure the Service

Fill in the following:

| Field | Value |
|-------|-------|
| **Name** | `fullstacknotes` |
| **Environment** | `Python 3` |
| **Build Command** | `pip install -r requirements.txt` |
| **Start Command** | `gunicorn main:app` |
| **Plan** | `Free` |

### ✅ Step 4: Add Environment Variables

Click **Advanced** → **Add Environment Variable**

Add these one by one:

1. **Key**: `FLASK_ENV` | **Value**: `production`
2. **Key**: `SECRET_KEY` | **Value**: Generate here: [random.org](https://www.random.org/password-generator/)

### ✅ Step 5: Deploy

1. Click **Create Web Service**
2. Wait for the deployment (2-5 minutes)
3. Once complete, you'll get a live URL like:
   ```
   https://fullstacknotes-xxxxx.onrender.com
   ```

**Congratulations! Your app is LIVE! 🎉**

---

## Part 4: Continuous Deployment

Every time you push code to GitHub:

```bash
git add .
git commit -m "Your update message"
git push origin main
```

**Render automatically deploys the latest code!** ⚡

---

## Troubleshooting

### App won't deploy?
- Check the **Logs** tab in Render
- Make sure all dependencies are in `requirements.txt`
- Verify `Procfile` and `render.yaml` exist

### Database not working?
- The app uses SQLite - it's automatically created
- Check `website/database.db` exists locally

### Can't sign up/login?
- Make sure you're not in a private browsing window
- Clear browser cookies
- Try a different browser

### Static files not loading?
- The app serves static files automatically
- If issues persist, check browser console (F12)

---

## Next Steps

### Make changes locally:

```bash
# Activate venv
venv\Scripts\activate

# Make your changes to files

# Test locally
python main.py  # Visit http://localhost:5000

# Upload to GitHub
git add .
git commit -m "Fixed: [your change]"
git push origin main
```

Render detects the push and automatically redeploys! 

---

## Useful Commands Reference

```bash
# Activate virtual environment (Windows)
venv\Scripts\activate

# Deactivate virtual environment
deactivate

# Install packages
pip install -r requirements.txt

# Run locally
python main.py

# Git commands
git status              # Check changes
git add .              # Stage all changes
git commit -m "message" # Create commit
git push origin main   # Push to GitHub
git pull origin main   # Pull latest changes

# View Git log
git log --oneline -5   # Last 5 commits
```

---

## Custom Domain (Optional)

To use your own domain instead of `onrender.com`:

1. Go to Render dashboard
2. Click your service
3. Go to **Settings** → **Custom Domain**
4. Enter your domain (e.g., `mynotes.com`)
5. Update your DNS settings (follow Render's instructions)

---

## Monitor Your App

In Render Dashboard:
- **Logs**: See what your app is doing
- **Metrics**: View CPU, memory, requests
- **Events**: See deployment history

---

## Security Tips

✅ Always keep `SECRET_KEY` secret!
✅ Use strong passwords for accounts
✅ Keep dependencies updated
✅ Don't commit `.env` files
✅ Use HTTPS (Render provides this automatically)

---

**You're all set! Happy coding! 🎉**

Questions? Check the main [README.md](README.md)
