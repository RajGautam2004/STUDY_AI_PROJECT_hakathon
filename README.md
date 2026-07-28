# 📚 StudyMate AI — Your Personal Study Companion

https://study-ai-project-hakathon-eta.vercel.app/

A full-stack AI-powered study platform with **personalized study plans, smart quizzes, flashcards, AI chatbot with citations, certificates, and video recommendations**.

**Features:**
- 🎯 **AI Study Plans** — Generates week-by-week, day-by-day study roadmaps based on your exam + deadline
- 📚 **Materials Management** — Upload PDFs/text OR let AI fetch online resources  
- 💬 **Citation Chatbot** — Ask questions about your materials with cited answers (RAG)
- 📝 **Smart Quizzes** — Auto-generate quizzes, track weak topics, score them
- 🎴 **Flashcards** — Interview + exam prep with flip-card UI
- 🎥 **Video Recommendations** — Based on weak areas or topics of interest
- 🏆 **Auto-Certificates** — PDF certificates when you score ≥ 50%
- 🔄 **Flexible AI** — Switch between Gemini & Groq with one env variable

**Tech Stack:**
- **Backend:** Node.js + Express, SQLite (better-sqlite3), AI via Gemini or Groq
- **Frontend:** React 18, Vite, Tailwind CSS
- **Design:** Custom animated mascot, dark theme (navy/gold), fully responsive

---

## ⚡ Quick Start (2 min setup)

### 1. Clone / Extract the project
```bash
unzip study-ai-project.zip
cd study-ai-project
```

### 2. Install dependencies

**Backend:**
```bash
cd backend
npm install
cp .env.example .env
```

**Frontend:**
```bash
cd ../frontend
npm install
```

### 3. Set up your AI API keys

Edit `backend/.env`:
```bash
# Choose AI provider
AI_PROVIDER=groq  # or "gemini"

# Groq (free, fast)
GROQ_API_KEY=gsk_your_key_here
# Get free key: https://console.groq.com/keys

# OR Gemini (free)
GEMINI_API_KEY=your_key_here
# Get free key: https://aistudio.google.com/app/apikey
```

### 4. Start both servers

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
# Runs on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
# Runs on http://localhost:5173
# Opens in browser automatically
```

### 5. Create account & start studying
- Go to **Register** → enter name/email/password
- **Onboarding:** Tell the AI your exam + deadline → auto-generates your study plan
- Upload materials or let AI fetch resources
- Start quizzing, chatting, flashcards!

---

## 🔑 API Keys Setup

### **Option A: Groq (Recommended — Faster & Free)**
1. Go to https://console.groq.com/keys
2. Sign up with Google/GitHub (free)
3. Create API key
4. Copy to `backend/.env`:
   ```
   AI_PROVIDER=groq
   GROQ_API_KEY=gsk_your_key_here
   GROQ_MODEL=llama-3.3-70b-versatile
   ```

### **Option B: Gemini (Free, Google's AI)**
1. Go to https://aistudio.google.com/app/apikey
2. Click "Create API Key"
3. Copy to `backend/.env`:
   ```
   AI_PROVIDER=gemini
   GEMINI_API_KEY=your_key_here
   GEMINI_MODEL=gemini-2.5-flash
   ```

**Switching later?** Just change `AI_PROVIDER=` in `.env` and restart backend. No code changes needed.

---

## 📂 Project Structure

```
study-ai-project/
├── backend/
│   ├── server.js              # Express entry point
│   ├── db.js                  # SQLite database setup
│   ├── package.json
│   ├── .env.example
│   ├── routes/
│   │   ├── auth.js            # Login/register
│   │   ├── goals.js           # Onboarding
│   │   ├── studyplan.js       # AI study plan generation
│   │   ├── materials.js       # Upload + AI fetch resources
│   │   ├── chat.js            # RAG chatbot with citations
│   │   ├── quiz.js            # Quiz generation + scoring
│   │   ├── flashcards.js      # Flashcard generation
│   │   ├── certificate.js     # PDF certificate generation
│   │   └── videos.js          # Video recommendations
│   ├── services/
│   │   ├── aiProvider.js      # Gemini/Groq abstraction
│   │   ├── textChunk.js       # RAG chunking + retrieval
│   │   ├── pdfExtract.js      # PDF text extraction
│   │   └── certGenerator.js   # PDF certificate maker
│   └── middleware/
│       └── authMiddleware.js
│
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── src/
│       ├── main.jsx           # React entry
│       ├── App.jsx            # Routes
│       ├── api.js             # Axios + auth interceptor
│       ├── components/
│       │   ├── Mascot.jsx     # Animated owl mascot
│       │   ├── Navbar.jsx     # Top nav + logout
│       │   └── ProtectedRoute.jsx
│       ├── context/
│       │   └── AuthContext.jsx  # Token + user state
│       ├── pages/
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── Onboarding.jsx
│       │   ├── Dashboard.jsx
│       │   ├── StudyPlan.jsx
│       │   ├── Materials.jsx
│       │   ├── Chatbot.jsx
│       │   ├── Quiz.jsx
│       │   ├── Flashcards.jsx
│       │   ├── Videos.jsx
│       │   └── Certificates.jsx
│       └── styles/
│           └── index.css
│
└── README.md (this file)
```

---

## 🚀 Features in Detail

### 1. **Personalized Study Plan**
- Enter exam name, goal, deadline, and to-dos
- AI generates a week-by-week breakdown with daily tasks and estimated study hours
- View the entire timeline at once

### 2. **Study Materials**
- **Upload** PDFs or text files  
- **Fetch** — AI searches and recommends online resources (YouTube, books, articles)
- Use materials in quizzes, chatbot, and flashcards

### 3. **Ask AI (Chatbot)**
- Chat about your uploaded/fetched materials
- Powered by RAG (Retrieval-Augmented Generation) — answers cite sources
- Filter by material if you want focused answers

### 4. **Quizzes**
- Generate multiple-choice quizzes from materials or any topic
- Adjust difficulty (easy/medium/hard) and number of questions
- Auto-scores and identifies weak topics
- Get a certificate if you score ≥ 50%

### 5. **Flashcards**
- Create or generate flashcard sets for interview prep
- Flip-card UI for quick review
- Progress bar to track where you are in a set

### 6. **Video Recommendations**
- Recommend videos by topic
- Show weak quiz areas and suggest videos to review those topics
- Links to YouTube videos (or YouTube search if API not configured)

### 7. **Certificates**
- Automatically generated PDF when quiz score ≥ 50%
- Professional design with your name, score, and issue date
- Download and share!

---

## 🔌 API Endpoints Summary

| Method | Endpoint | Auth | What it does |
|--------|----------|------|---|
| POST | `/api/auth/register` | — | Create account |
| POST | `/api/auth/login` | — | Log in |
| POST | `/api/goals` | ✓ | Save exam/goal/deadline |
| GET | `/api/goals/latest` | ✓ | Get latest goal |
| POST | `/api/studyplan/generate` | ✓ | Generate AI study plan |
| GET | `/api/studyplan/latest` | ✓ | Get study plan |
| POST | `/api/materials/upload` | ✓ | Upload PDF/text |
| POST | `/api/materials/fetch-online` | ✓ | AI fetch resources |
| GET | `/api/materials` | ✓ | List materials |
| POST | `/api/chat/ask` | ✓ | Ask AI (citation chatbot) |
| GET | `/api/chat/history` | ✓ | Chat history |
| POST | `/api/quiz/generate` | ✓ | Generate quiz |
| POST | `/api/quiz/{id}/submit` | ✓ | Submit answers |
| GET | `/api/quiz/attempts` | ✓ | Quiz history |
| POST | `/api/flashcards/generate` | ✓ | Generate flashcards |
| GET | `/api/flashcards` | ✓ | List flashcard sets |
| POST | `/api/certificate/generate/{attemptId}` | ✓ | Generate certificate |
| GET | `/api/certificate` | ✓ | List certificates |
| POST | `/api/videos/recommend` | ✓ | Recommend videos |

---

## 🛠️ Customization

### Change the Mascot
Edit `frontend/src/components/Mascot.jsx`:
- Modify SVG elements to change colors, shapes, features
- Adjust animation speeds in tailwind config

### Customize Design Colors
`frontend/tailwind.config.js`:
```js
extend: {
  colors: {
    ink: "#0B1220",      // Dark bg
    panel: "#121B2E",    // Cards
    gold: "#F5B841",     // Accent
    // ... edit these
  }
}
```

### AI Provider Configuration
- Change `AI_PROVIDER` in `.env` — no code changes needed
- Both providers use the same internal interface (`services/aiProvider.js`)

### Increase Certificate Generation Threshold
In `backend/routes/certificate.js`, change the `>= 50` check to any percentage you want.

---

## 📊 Database Schema

SQLite database auto-created in `backend/data/studyai.db`:

**Tables:**
- `users` — name, email, password hash
- `goals` — exam, goal, deadline, todos
- `study_plans` — AI-generated week/day breakdown
- `materials` — uploaded/fetched study content
- `chat_messages` — chat history with citations
- `quizzes` — generated quiz questions
- `quiz_attempts` — scores and weak topics
- `flashcards` — generated flashcard sets
- `certificates` — generated PDFs

---

## 🐛 Troubleshooting

**"API key not set"**  
→ Add `GEMINI_API_KEY` or `GROQ_API_KEY` to `backend/.env`

**"Cannot open database" error**  
→ Ensure `backend/data/` directory can be created. It auto-creates on first run.

**Frontend can't reach backend**  
→ Make sure backend runs on `5000` and frontend proxy is set to `http://localhost:5000`

**Quizzes/flashcards don't generate**  
→ Check you have a valid AI API key in `.env`

**Certificate downloads fail**  
→ Ensure `backend/certificates/` directory exists and is writable

---

## 🚢 Deployment

### Backend (e.g., Render, Railway)
1. Push code to GitHub
2. Connect repo to Render/Railway
3. Set environment variables (`PORT`, `JWT_SECRET`, AI keys)
4. Deploy

### Frontend (e.g., Vercel, Netlify)
1. Run `npm run build` locally
2. Push to GitHub
3. Connect to Vercel/Netlify
4. Set API proxy to production backend
5. Deploy

---

## 📄 License

Open source — fork and modify as you like!

---

## ❓ FAQ

**Q: Can I use both Gemini and Groq at the same time?**  
A: No, but switching takes 1 second (change `AI_PROVIDER` in `.env`).

**Q: Do I need a YouTube API key for videos?**  
A: Optional. Without it, the app generates direct YouTube search links.

**Q: How long are study sessions stored?**  
A: Forever — stored in SQLite. You can delete old quizzes/chats via delete endpoints.

**Q: Can I self-host this?**  
A: Yes! Both backend and frontend run anywhere Node.js runs (your server, VPS, Docker, etc).

---
https://study-ai-project-hakathon-eta.vercel.app/
**Built with ❤️ by StudyMate Team**

Questions? Open an issue or reach out!
