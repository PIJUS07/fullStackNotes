# 📝 Full Stack Notes App

A modern, full-stack web application for creating and managing personal notes. Built with Flask, SQLAlchemy, and Bootstrap 5.

## ✨ Features

- 🔐 **User Authentication** - Secure signup and login system
- 📝 **Create Notes** - Write and save your thoughts
- 🗑️ **Delete Notes** - Remove notes you no longer need
- 🎨 **Modern UI** - Beautiful gradient interface with Bootstrap 5
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile
- 🔒 **Password Security** - Passwords hashed with Werkzeug security

## 🛠️ Tech Stack

- **Backend**: Flask 3.0.0
- **Database**: SQLite with SQLAlchemy ORM
- **Authentication**: Flask-Login
- **Frontend**: Bootstrap 5, HTML5, CSS3, JavaScript
- **Server**: Gunicorn (for production)
- **Deployment**: Render.com

## 📋 Prerequisites

- Python 3.8+
- pip (Python package manager)
- Git

## 🚀 Local Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/fullStackNotes.git
cd fullStackNotes
```

### 2. Create Virtual Environment

```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Setup Environment Variables

Create a `.env` file in the root directory:

```env
FLASK_ENV=development
SECRET_KEY=your-secret-key-here
```

### 5. Run the Application

```bash
python main.py
```

The app will be available at `http://localhost:5000`

## 📁 Project Structure

```
fullStackNotes/
├── main.py                 # Application entry point
├── requirements.txt        # Python dependencies
├── .env.example           # Environment variables template
├── Procfile               # Heroku/Render deployment config
├── render.yaml            # Render deployment config
├── README.md              # This file
└── website/
    ├── __init__.py        # Flask app factory
    ├── models.py          # Database models (User, Note)
    ├── views.py           # Home page routes
    ├── auth.py            # Authentication routes
    ├── static/
    │   └── index.js       # Frontend JavaScript
    └── templates/
        ├── base.html      # Base template
        ├── home.html      # Home page
        ├── login.html     # Login page
        └── signup.html    # Sign up page
```

## 🔧 Configuration

### secret_key

- **Development**: Uses default key (fine for development)
- **Production**: Set via environment variable or Render dashboard

### Database

- Uses SQLite for simplicity
- Automatically created on first run
- Located at `website/database.db`

## 🌐 GitHub Deployment Guide

### Step 1: Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial commit: Full Stack Notes App"
```

### Step 2: Create GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click **New Repository**
3. Name it `fullStackNotes`
4. Do NOT initialize with README (we have one)
5. Click **Create Repository**

### Step 3: Push to GitHub

```bash
git remote add origin https://github.com/yourusername/fullStackNotes.git
git branch -M main
git push -u origin main
```

## 🚀 Deploy to Render

### Step 1: Create Render Account

1. Go to [Render.com](https://render.com)
2. Sign up with GitHub (recommended)

### Step 2: Create Web Service

1. Click **New +** → **Web Service**
2. Select your GitHub repository
3. Configure:
   - **Name**: `fullstacknotes` (or your preference)
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn main:app`
   - **Plan**: Free (for free tier)

### Step 3: Set Environment Variables

In Render Dashboard:
1. Go to your service
2. Click **Environment**
3. Add these variables:
   - `FLASK_ENV`: `production`
   - `SECRET_KEY`: Generate a secure key [here](https://www.random.org/password-generator/)
   - `DATABASE_URL`: Leave empty (uses SQLite)

### Step 4: Deploy

Click **Deploy** - Render will build and start your app automatically!

Your app will be live at: `https://fullstacknotes-xxxxx.onrender.com`

## ⚙️ Available Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/` | GET | Home page (requires login) |
| `/` | POST | Create new note |
| `/login` | GET, POST | User login |
| `/signup` | GET, POST | User registration |
| `/logout` | GET | User logout |
| `/delete-note` | POST | Delete a note (JSON) |

## 🐛 Bug Fixes in This Version

- ✅ Fixed logout functionality
- ✅ Added confirmation before deleting notes
- ✅ Improved error handling
- ✅ Better responsive design
- ✅ Modern Bootstrap 5 UI

## 🔐 Security Notes

- **Passwords**: Hashed using Werkzeug security
- **Session**: Managed by Flask-Login with secure cookies
- **CSRF**: Protected by Jinja2 templates
- **Database**: Use PostgreSQL in production for better security

## 📈 Future Enhancements

- [ ] Add note categories/tags
- [ ] Share notes with other users
- [ ] Dark mode toggle
- [ ] Note search functionality
- [ ] Rich text editor
- [ ] Email verification
- [ ] Two-factor authentication
- [ ] PostgreSQL database
- [ ] API documentation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License.

## 💬 Support

For issues or questions:
1. Check existing GitHub issues
2. Create a new issue with detailed description
3. Include steps to reproduce the problem

## 🙏 Acknowledgments

- Flask documentation
- Bootstrap team
- Flask-SQLAlchemy
- Render.com for free hosting

---

**Happy Note Taking! 📝**

Made with ❤️ by Your Name

Flask: A lightweight web framework for Python.<br>
SQLAlchemy: An Object-Relational Mapping (ORM) library for database management.<br>
Jinja: A templating engine for rendering dynamic web pages.<br>
Python: The programming language used for the back-end logic.

The Flask Notes Web Application aims to provide users with a user-friendly and efficient platform for note-taking and organization. With its extensive set of features and a robust technical stack, it empowers users to stay organized, collaborate, and easily access their notes from any device with an internet connection.
