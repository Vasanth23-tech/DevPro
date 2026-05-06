# DevPro - Full-Stack Web Application

## Overview
A complete full-stack responsive web application built with Node.js, Express, and SQLite. Satisfies all 90-hour Advorix training assignment requirements.

## Tech Stack
- **Frontend:** HTML5, CSS3 (Flexbox + Grid), Vanilla JavaScript
- **Backend:** Node.js + Express.js
- **Database:** SQLite (via better-sqlite3) — 2 tables: `users`, `contacts`
- **Auth:** Sessions + bcrypt password hashing

## Pages (7 total)
| Page | URL |
|------|-----|
| Home | `/` |
| About | `/about` |
| Services | `/services` |
| Blog/Projects | `/blog` |
| Contact | `/contact` |
| Dashboard (auth) | `/dashboard` |
| Admin Panel | `/admin` |
| Login | `/login` |
| Register | `/register` |

## Features Checklist

### ✅ Frontend (30 hrs)
- [x] HTML5 semantic structure
- [x] CSS3 Flexbox + Grid layouts
- [x] Vanilla JavaScript throughout
- [x] 7 pages (Home, About, Services, Blog, Contact, Dashboard, Admin)
- [x] Fully responsive (mobile + tablet + desktop)
- [x] Responsive navigation bar with hamburger menu
- [x] Footer with social links
- [x] Form validation (JavaScript — Contact, Login, Register)
- [x] Modal popups (Home CTA, Blog posts, Admin message viewer)
- [x] Auto-sliding testimonials slider (3 slides)
- [x] FAQ accordion toggle (Services page)

### ✅ Backend (25 hrs)
- [x] Node.js + Express
- [x] Contact form backend handling (`POST /api/contact`)
- [x] User registration system (`POST /api/register`)
- [x] User login system (`POST /api/login`)
- [x] Session-based authentication
- [x] Input validation on all endpoints
- [x] Proper error handling

### ✅ Database (15 hrs)
- [x] SQLite database (app.db)
- [x] `users` table — stores id, name, email, hashed password, role, timestamp
- [x] `contacts` table — stores id, name, email, subject, message, timestamp
- [x] User data stored and retrieved dynamically (Admin panel)

### ✅ Admin Panel (10 hrs)
- [x] Admin login (role-based access control)
- [x] View all contact form submissions
- [x] View all registered users
- [x] Delete contact messages
- [x] Delete users

### ✅ Deployment & Docs (10 hrs)
- [x] Free hosting: Deploy on Railway.app or Render.com (instructions below)
- [x] GitHub: Push project to GitHub repository

---

## Setup & Installation

```bash
# 1. Install dependencies
npm install

# 2. Start the server
npm start

# 3. Open in browser
# Visit: http://localhost:3000
```

## Default Admin Credentials
```
Email:    admin@demo.com
Password: admin123
```

## Deployment on Railway (Free)
1. Push this project to GitHub
2. Go to https://railway.app and sign in with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repo → Railway auto-detects Node.js
5. Click "Deploy" — get a live URL in ~2 minutes!

## Deployment on Render (Free)
1. Push to GitHub
2. Go to https://render.com → New → Web Service
3. Connect GitHub repo
4. Build command: `npm install`
5. Start command: `node server.js`
6. Click "Create Web Service"

## Project Structure
```
webproject/
├── server.js          # Main Express server + all API routes
├── package.json
├── data/              # SQLite database (auto-created)
│   └── app.db
└── public/            # All frontend files
    ├── css/
    │   └── style.css  # All styles (responsive, animations)
    ├── js/
    │   └── main.js    # Shared JS (nav, footer, helpers)
    ├── index.html     # Home page
    ├── about.html     # About page
    ├── services.html  # Services + FAQ
    ├── blog.html      # Blog + Projects
    ├── contact.html   # Contact form
    ├── login.html     # Login page
    ├── register.html  # Registration page
    ├── dashboard.html # User dashboard
    └── admin.html     # Admin panel
```

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/register | Register new user |
| POST | /api/login | Login user |
| POST | /api/logout | Logout user |
| GET | /api/session | Get session info |
| POST | /api/contact | Submit contact form |
| GET | /api/admin/contacts | Get all contacts (admin) |
| DELETE | /api/admin/contacts/:id | Delete contact (admin) |
| GET | /api/admin/users | Get all users (admin) |
| DELETE | /api/admin/users/:id | Delete user (admin) |
