# Travel Booking App - Windows Setup Guide

## Quick Start (One Command)

1. Open PowerShell in the `travel-app` folder
2. Run:
```powershell
.\start.bat
```

This will:
- Install all dependencies
- Seed the database
- Start both backend and frontend servers
- Open browser windows automatically

---

## Manual Setup (Step by Step)

### Step 1: Open PowerShell

Right-click on the `travel-app` folder → **"Open in Terminal"** or **"Open PowerShell window here"**

### Step 2: Start Backend

In PowerShell, type these commands one by one:

```powershell
cd backend
npm install
npm run seed
npm start
```

**Leave this window open!** The server is running.

### Step 3: Start Frontend (New Window)

Open a **second** PowerShell window:

```powershell
cd travel-app\frontend
npx serve .
```

**Leave this window open too!**

### Step 4: Open Browser

Go to: `http://localhost:3000`

---

## Login Credentials

| Field | Value |
|-------|-------|
| Email | `edward@hello.com` |
| Password | `password123` |

---

## Common Windows Issues

### "Cannot find path" Error
**You typed:** `cd Desktop/travel-app/backend`  
**Fix:** You're already in Desktop. Just type: `cd travel-app/backend`

### "npm is not recognized"
**Fix:** Install Node.js from https://nodejs.org, then restart PowerShell

### "MongoDB connection error"
**Option A - Install MongoDB locally:**
1. Download MongoDB Community from https://www.mongodb.com/try/download/community
2. Install with default settings
3. Start MongoDB service

**Option B - Use MongoDB Atlas (Cloud - Easier):**
1. Go to https://www.mongodb.com/atlas
2. Create free account
3. Create cluster → Database Access → Add user
4. Network Access → Add IP (0.0.0.0/0 for all)
5. Get connection string
6. Edit `backend/.env`:
```
MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/travel_booking
```

### Port already in use
**Backend port 5000 busy:**
```powershell
# In backend/.env, change:
PORT=5001
```

**Frontend port 3000 busy:**
```powershell
npx serve . --listen 3001
```

---

## What Each Command Does

| Command | What it does |
|---------|-------------|
| `cd backend` | Go into backend folder |
| `npm install` | Download all required packages |
| `npm run seed` | Add demo flights, hotels, trains, buses to database |
| `npm start` | Start the API server |
| `npx serve .` | Start the web server for frontend |

---

## File Structure

```
travel-app/
├── backend/          ← API Server (Node.js)
│   ├── server.js     ← Main server file
│   ├── models/       ← Database models
│   ├── routes/       ← API endpoints
│   └── seed.js       ← Demo data
├── frontend/         ← Website (HTML/CSS/JS)
│   ├── index.html    ← Main page
│   ├── styles.css    ← All styles
│   └── app.js        ← All JavaScript
└── start.bat         ← One-click starter
```

---

## Next Time You Run

Just double-click `start.bat` or run:
```powershell
cd travel-app
.\start.bat
```
