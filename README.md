# SniperThink – Full Stack Assignment

A complete full-stack application featuring an **Interactive Strategy Flow** frontend and a **Distributed File Processing System** backend.

---

## 🏗 Project Structure

```
sniperthink/
├── frontend/                 # React (Vite) — Interactive Strategy Flow
│   ├── src/
│   │   ├── components/
│   │   │   ├── StrategyFlow/   # StrategyStep, ProgressIndicator, InterestForm
│   │   │   ├── Layout/         # Header, Footer
│   │   │   └── common/
│   │   ├── data/               # strategySteps.js (structured data source)
│   │   ├── hooks/              # useScrollProgress, useIntersectionObserver
│   │   ├── services/           # api.js (Axios service layer)
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css           # Design system & global styles
│   └── package.json
│
├── backend/                  # Express + Redis + PostgreSQL
│   ├── controllers/            # interestController, fileController, jobController, resultController
│   ├── routes/                 # interestRoutes, fileRoutes, jobRoutes, resultRoutes
│   ├── services/               # queueService, fileProcessingService
│   ├── workers/                # fileWorker.js (BullMQ worker)
│   ├── models/                 # User, File, Job, Result, Interest (Sequelize)
│   ├── config/                 # database.js, redis.js
│   ├── middleware/             # upload.js (Multer)
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## ⚡ Part 1: Frontend — Interactive Strategy Flow

### Features
- **5 Strategy Steps** rendered dynamically from structured data source
- **Unique Animations** — each step has a different entry animation (slideFromLeft, slideFromRight, scaleUp, rotateIn, slideFromBottom)
- **Scroll-based Animations** — parallax icon movement via `useScroll` + `useTransform`
- **User Interaction** — hover particles, click to expand details, "I'm Interested" button
- **Visual Progress Indicator** — fixed sidebar with animated dots tracking active step
- **Interest Form Modal** — with loading/success/error states + backend integration
- **Responsive Design** — fully adapted for desktop, tablet, and mobile
- **Performance** — `requestAnimationFrame` throttled scroll, passive event listeners, `IntersectionObserver`

### Tech Stack
- React (Vite) — Functional Components + Hooks
- Framer Motion — scroll and interaction animations
- Axios — API integration
- Custom Hooks — `useScrollProgress`, `useIntersectionObserver`

### Running Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## ⚡ Part 2: Backend — Distributed File Processing System

### API Endpoints

#### Interest API (Frontend Integration)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/interest` | Submit interest form (name, email, selectedStep) |

#### File Processing API
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/files/upload` | Upload PDF/TXT file (max 10MB) |
| GET | `/api/files?email=` | List user's uploaded files |
| GET | `/api/jobs/:jobId` | Get job status & progress |
| GET | `/api/jobs` | List all jobs (paginated) |
| GET | `/api/results/:jobId` | Get processed results |
| GET | `/api/health` | Health check |

### Database Models (PostgreSQL + Sequelize)
- **Users** — id, name, email
- **Files** — id, user_id, file_path, original_name, file_size, mime_type, uploaded_at
- **Jobs** — id, file_id, status, progress, attempts, max_attempts, error_message
- **Results** — id, job_id, word_count, paragraph_count, keywords (JSONB)
- **Interests** — id, name, email, selected_step

### Job Queue System (BullMQ + Redis)
- Jobs go through states: `pending` → `processing` → `completed` / `failed`
- Worker processes up to **3 jobs concurrently**
- **Auto-retry** with exponential backoff (max 3 attempts)
- Progress updates at 10%, 30%, 50%, 70%, 90%, 100%
- Failed jobs are retried, permanently failed after all attempts exhausted

### Processing Logic
- Extract text from PDF (using `pdf-parse`) or TXT files
- Calculate **word count**
- Count **paragraphs**
- Identify **top 10 keywords** (stop-word filtering)

### Tech Stack
- Node.js + Express.js
- PostgreSQL + Sequelize ORM
- Redis + BullMQ
- Multer (file uploads)
- pdf-parse (PDF text extraction)

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL running on localhost:5432
- Redis running on localhost:6379

### Setup

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd sniperthink
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   
   # Create the PostgreSQL database
   createdb sniperthink
   
   # Configure .env (edit if needed)
   # Start the server
   npm run dev
   
   # In a separate terminal, start the worker
   npm run worker
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Access**
   - Frontend: http://localhost:5173
   - Backend: http://localhost:5000

---

## 🎨 Architecture Decisions

### Frontend
- **Data-driven rendering**: All strategy steps come from `src/data/strategySteps.js` — no hardcoded JSX content
- **Custom hooks**: `useScrollProgress` and `useIntersectionObserver` encapsulate complex browser APIs
- **Component composition**: Each step is a self-contained component with its own animation logic
- **Performance**: rAF-throttled scroll handlers, passive event listeners, IntersectionObserver for viewport detection

### Backend
- **Separation of concerns**: Controllers, routes, services, models, and workers are cleanly separated
- **Atomic job processing**: Database status updates prevent duplicate processing
- **Graceful retry**: Exponential backoff with attempt tracking
- **Concurrent workers**: BullMQ handles concurrency with configurable limits

---

## 📋 Environment Variables

### Backend (.env)
```
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sniperthink
DB_USER=postgres
DB_PASSWORD=postgres
REDIS_HOST=localhost
REDIS_PORT=6379
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```
