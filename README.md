# 🌱 SAHYOG — AI Smart Farming Platform

> Maharashtra's first AI-powered agriculture platform for crop disease detection, mandi price tracking, and intelligent farming assistance.

---

## 🚀 Tech Stack

| Layer    | Technology                                  |
| -------- | ------------------------------------------- |
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion |
| Backend  | Node.js, Express.js, MongoDB, Mongoose      |
| Auth     | JWT + bcryptjs                              |
| AI       | Groq API (Llama 4 Scout + Llama 3.3 70B)    |
| Charts   | Recharts                                    |
| Upload   | Multer                                      |
| Security | Helmet, Rate Limiting, Input Validation     |

---

## 📁 Project Structure

```
sahyog/
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js    # Register, login, profile
│   │   ├── diseaseController.js # AI disease analysis
│   │   ├── mandiController.js   # Mandi price data
│   │   ├── assistantController.js # AI chat
│   │   └── dashboardController.js # User dashboard data
│   ├── middleware/
│   │   ├── auth.js              # JWT middleware
│   │   ├── upload.js            # Multer image upload
│   │   └── errorHandler.js      # Global error handling
│   ├── models/
│   │   ├── User.js              # User schema
│   │   ├── DiseaseAnalysis.js   # Disease analysis schema
│   │   └── ChatHistory.js       # Chat session schema
│   ├── routes/
│   │   ├── auth.js
│   │   ├── disease.js
│   │   ├── mandi.js
│   │   ├── assistant.js
│   │   └── dashboard.js
│   ├── services/
│   │   └── groqService.js       # Groq AI integration
│   ├── uploads/                 # Uploaded images (auto-created)
│   ├── .env                     # Environment variables
│   ├── server.js                # Main entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── layout/
    │   │   │   ├── Layout.jsx
    │   │   │   ├── Navbar.jsx
    │   │   │   └── Footer.jsx
    │   │   └── ui/
    │   │       ├── LoadingScreen.jsx
    │   │       └── Skeleton.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx   # Global auth state
    │   ├── pages/
    │   │   ├── Home.jsx          # Landing page
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx      # 2-step registration
    │   │   ├── Dashboard.jsx     # User analytics dashboard
    │   │   ├── DiseaseAnalysis.jsx # AI crop analysis
    │   │   ├── MandiTracker.jsx  # Live mandi prices
    │   │   ├── Assistant.jsx     # AI chat assistant
    │   │   └── Profile.jsx
    │   ├── services/
    │   │   └── api.js            # Axios with auth interceptor
    │   ├── App.jsx               # Router + providers
    │   ├── main.jsx
    │   └── index.css             # Design system
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

---

## ⚙️ Setup & Installation

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- Git

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd sahyog
```

### 2. Backend Setup

```bash
cd backend
npm install

# Edit .env file with your settings:
# MONGODB_URI=mongodb://localhost:27017/sahyog   (or MongoDB Atlas URI)
# JWT_SECRET=your_super_secret_key_here
# GROK_API_KEY=your_groq_api_key  (already set)

npm run dev
```

Backend runs on: **http://localhost:5000**

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: **http://localhost:5173**

---

---

## 📡 API Endpoints

### Auth

| Method | Endpoint           | Description           |
| ------ | ------------------ | --------------------- |
| POST   | /api/auth/register | Register new user     |
| POST   | /api/auth/login    | Login                 |
| GET    | /api/auth/profile  | Get profile (auth)    |
| PUT    | /api/auth/profile  | Update profile (auth) |

### Disease Analysis

| Method | Endpoint             | Description                   |
| ------ | -------------------- | ----------------------------- |
| POST   | /api/disease/analyze | Upload image + analyze (auth) |
| GET    | /api/disease/history | Analysis history (auth)       |
| GET    | /api/disease/:id     | Single analysis (auth)        |

### Mandi Tracker

| Method | Endpoint                            | Description               |
| ------ | ----------------------------------- | ------------------------- |
| GET    | /api/mandi/districts                | All Maharashtra districts |
| GET    | /api/mandi/markets/:district        | Markets in district       |
| GET    | /api/mandi/crops                    | Available crops           |
| GET    | /api/mandi/prices?district=X&crop=Y | Live prices               |
| GET    | /api/mandi/top-markets?crop=X       | Best markets              |

### AI Assistant

| Method | Endpoint                   | Description           |
| ------ | -------------------------- | --------------------- |
| POST   | /api/assistant/chat        | Send message (auth)   |
| GET    | /api/assistant/history     | Chat sessions (auth)  |
| GET    | /api/assistant/session/:id | Single session (auth) |

### Dashboard

| Method | Endpoint       | Description                     |
| ------ | -------------- | ------------------------------- |
| GET    | /api/dashboard | User stats & recent data (auth) |

---

## 🌟 Features

### 1. AI Crop Disease Analysis

- Upload photo via drag-and-drop
- Groq AI (Llama 4 Scout Vision) analyzes the image
- Returns: disease name, confidence %, severity, symptoms, causes, treatment, prevention, fertilizers, medicines
- Full analysis history saved per user

### 2. Live Maharashtra Mandi Tracker

- 34+ districts, 200+ markets covered
- Crop price comparison with bar charts
- AI-powered market recommendations (best market to sell)
- Price trend analysis (Rising/Falling/Stable)

### 3. AI Farming Assistant

- Conversational AI powered by Llama 3.3 70B
- Specializes in Maharashtra agriculture
- Handles: crop advice, disease questions, fertilizer recommendations, seasonal planning
- Full conversation history saved

### 4. User Dashboard

- Analytics charts (weekly activity, disease breakdown)
- Recent analysis history
- Quick action shortcuts

### 5. Security

- JWT authentication
- bcrypt password hashing
- Rate limiting (100 req/15min general, 10 req/min for AI)
- Helmet security headers
- Multer file validation (type + size)
- Input sanitization

---

## 🚢 Production Deployment

### Option 1: Deploy to Railway/Render (Full Stack)

**Backend:**

1. Push to GitHub
2. Connect to Railway or Render
3. Set environment variables
4. Set build command: `npm install`
5. Set start command: `node server.js`

**Frontend:**

1. Build: `npm run build`
2. Deploy `dist/` to Vercel or Netlify
3. Set `VITE_API_URL` env var to backend URL
4. Update `vite.config.js` proxy OR use env var in api.js

### Option 2: VPS Deployment

```bash
# Backend with PM2
npm install -g pm2
cd backend && pm2 start server.js --name sahyog-api

# Frontend build
cd frontend && npm run build
# Serve dist/ with Nginx
```

### MongoDB Atlas (Production DB)

1. Create cluster at mongodb.com/atlas
2. Get connection string
3. Replace MONGODB_URI in .env

---

## 🎨 Design System

- **Font:** Sora (display) + Plus Jakarta Sans (body)
- **Primary:** Sage green (#4d8550)
- **Accent:** Earth amber (#d4812c)
- **Background:** Deep forest (#0a1a0b)
- **UI Style:** Glassmorphism + dark theme + grain texture
- **Animations:** Framer Motion page transitions, micro-interactions

---

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Hamburger nav on mobile
- Touch-friendly interactions

---

## 🔧 Scripts

```bash
# Backend
npm run dev    # Development with nodemon
npm start      # Production

# Frontend
npm run dev    # Development server (port 5173)
npm run build  # Production build
npm run preview # Preview production build
```

---

Built with ❤️ for farmers of Maharashtra | SAHYOG — सहयोग
